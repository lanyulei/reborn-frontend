/** 瀑布图上方的工具栏：展开 / 折叠全部、只看错误、按服务或操作名搜索并在匹配之间跳转。 */
import { DownOutlined, UpOutlined } from '@ant-design/icons';
import { Button, Input, Space, Switch } from 'antd';
import type React from 'react';
import { useT } from '@/utils/i18n';
import { useDetailStyles } from './style';
import type { TraceView } from './useTraceView';

export const WaterfallToolbar: React.FC<{
  view: TraceView;
  /** 跳到下一个（1）/ 上一个（-1）匹配 */
  onJump: (delta: 1 | -1) => void;
  /** 「显示原文」开关；没有查看未脱敏内容的权限时不传 */
  unmask?: { on: boolean; onChange: (on: boolean) => void };
}> = ({ view, onJump, unmask }) => {
  const t = useT();
  const { styles } = useDetailStyles();
  const { matches, cursor } = view;
  return (
    <div className={styles.toolbar}>
      <Space>
        <Button onClick={view.expandAll}>
          {t('pages.telemetry.trace.waterfall.expandAll')}
        </Button>
        <Button onClick={view.collapseAll}>
          {t('pages.telemetry.trace.waterfall.collapseAll')}
        </Button>
      </Space>
      <Space size={6}>
        <Switch
          size="small"
          checked={view.errorsOnly}
          disabled={view.model.errorCount === 0}
          onChange={view.setErrorsOnly}
        />
        <span>{t('pages.telemetry.trace.waterfall.errorsOnly')}</span>
      </Space>
      {unmask && (
        <Space size={6}>
          <Switch size="small" checked={unmask.on} onChange={unmask.onChange} />
          <span>{t('pages.telemetry.trace.unmask.switch')}</span>
        </Space>
      )}
      <div className={styles.toolbarSpacer} />
      <Input
        style={{ width: 260 }}
        allowClear
        value={view.keyword}
        placeholder={t('pages.telemetry.trace.waterfall.search')}
        onChange={(event) => view.setKeyword(event.target.value)}
        onPressEnter={(event) => onJump(event.shiftKey ? -1 : 1)}
      />
      {view.keyword.trim() !== '' && (
        <span className={styles.matchCount}>
          {matches.length === 0
            ? t('pages.telemetry.trace.waterfall.noMatch')
            : `${cursor >= 0 ? cursor + 1 : 0} / ${matches.length}`}
        </span>
      )}
      <Space.Compact>
        <Button
          icon={<UpOutlined />}
          disabled={matches.length === 0}
          aria-label={t('pages.telemetry.trace.waterfall.prev')}
          onClick={() => onJump(-1)}
        />
        <Button
          icon={<DownOutlined />}
          disabled={matches.length === 0}
          aria-label={t('pages.telemetry.trace.waterfall.next')}
          onClick={() => onJump(1)}
        />
      </Space.Compact>
    </div>
  );
};
