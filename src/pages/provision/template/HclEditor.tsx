/**
 * HCL 代码编辑器（CodeMirror 6 + codemirror-lang-hcl）：语法高亮 / 行号 / 括号匹配 / 折叠。
 * 模板版本的 .tf 文件内容编辑用；外部 value 变化时同步进编辑器（不打断正在进行的输入）。
 * 受控组件模式与 @/components/YamlEditor 一致。
 */

import { Annotation, EditorState, type Extension } from '@codemirror/state';
import { theme as antdTheme } from 'antd';
import { createStyles } from 'antd-style';
import { basicSetup, EditorView } from 'codemirror';
import { hcl } from 'codemirror-lang-hcl';
import type React from 'react';
import { useEffect, useMemo, useRef } from 'react';

const useStyles = createStyles(({ token, css }) => ({
  editor: css`
    overflow: hidden;
    border: 1px solid ${token.colorBorder};
    border-radius: ${token.borderRadius}px;
    .cm-editor {
      font-size: 12px;
    }
    .cm-editor.cm-focused {
      outline: none;
    }
    .cm-scroller {
      font-family: ${token.fontFamilyCode};
      line-height: 1.6;
    }
  `,
}));

/** 标记由外部 value 同步产生的事务：不是用户输入，不回调 onChange */
const External = Annotation.define<boolean>();

/** 十六进制底色是否为深色（据此告诉 CodeMirror 用深色的语法高亮） */
const isDarkColor = (color: string): boolean => {
  const hex = /^#([0-9a-f]{6})/i.exec(color)?.[1];
  if (!hex) return false;
  const n = Number.parseInt(hex, 16);
  return (
    ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 <
    128
  );
};

/** 跟随 antd 主题（明 / 暗）的编辑器配色 */
const useEditorTheme = (): Extension => {
  const { token } = antdTheme.useToken();
  const dark = isDarkColor(token.colorBgContainer);
  return useMemo(
    () =>
      EditorView.theme(
        {
          '&': {
            backgroundColor: token.colorBgContainer,
            color: token.colorText,
          },
          '.cm-gutters': {
            backgroundColor: token.colorFillQuaternary,
            color: token.colorTextQuaternary,
            border: 'none',
          },
          '.cm-activeLine': { backgroundColor: token.colorFillQuaternary },
          '.cm-activeLineGutter': { backgroundColor: token.colorFillTertiary },
          '.cm-cursor': { borderLeftColor: token.colorText },
        },
        { dark },
      ),
    [token, dark],
  );
};

export const HclEditor: React.FC<{
  /** 可选：作为 Form.Item 的受控子组件时由表单注入 */
  value?: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  /** 编辑区的最大行数：内容不足时随内容变矮，超过后内部滚动；缺省 20 */
  maxLines?: number;
}> = ({ value = '', onChange, readOnly = false, maxLines = 20 }) => {
  const { styles } = useStyles();
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const editorTheme = useEditorTheme();

  useEffect(() => {
    if (!host.current) return;
    const instance = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          basicSetup,
          hcl(),
          EditorView.lineWrapping,
          editorTheme,
          EditorView.theme({
            // 高度随内容自适应，封顶 maxLines 行（cm-editor 字号 12px、行高 1.6 → 1.6em 一行，
            // 加上 cm-content 上下各 4px 内边距）后内部滚动
            '&': { maxHeight: `calc(${maxLines} * 1.6em + 8px)` },
            '.cm-scroller': { overflow: 'auto' },
          }),
          EditorState.readOnly.of(readOnly),
          EditorView.editable.of(!readOnly),
          EditorView.updateListener.of((update) => {
            if (
              update.docChanged &&
              !update.transactions.some((tr) => tr.annotation(External))
            ) {
              onChangeRef.current?.(update.state.doc.toString());
            }
          }),
        ],
      }),
    });
    view.current = instance;
    return () => {
      instance.destroy();
      view.current = null;
    };
  }, [readOnly, editorTheme, maxLines]);

  useEffect(() => {
    const instance = view.current;
    if (!instance) return;
    const current = instance.state.doc.toString();
    if (current !== value) {
      instance.dispatch({
        changes: { from: 0, to: current.length, insert: value },
        annotations: External.of(true),
      });
    }
  }, [value]);

  return <div ref={host} className={styles.editor} />;
};
