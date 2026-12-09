/**
 * 帮助文档。/help 是首页（搜索入口 + 各文档集的卡片），/help/<文档集>/<文件名>#<锚点> 是某一篇。
 * 正文是随前端打包的 Markdown（见 @/features/help/manifest）。
 */
import { PageContainer } from '@ant-design/pro-components';
import { useAccess, useIntl, useParams } from '@umijs/max';
import type React from 'react';
import { useMemo, useState } from 'react';
import { helpSectionOf, visibleHelpDocs } from '@/features/help/manifest';
import { HelpLanding } from './Landing';
import { HelpReader } from './Reader';
import { HelpSearch } from './Search';

const HelpPage: React.FC = () => {
  const { locale } = useIntl();
  const { section, page } = useParams();
  const access = useAccess() as Record<string, unknown>;
  const [searching, setSearching] = useState(false);

  const docs = useMemo(() => visibleHelpDocs(access), [access]);
  const sections = useMemo(
    () => [...new Set(docs.map((doc) => helpSectionOf(doc.slug)))],
    [docs],
  );
  const reading = !!section && !!page;
  const current = reading
    ? docs.find((doc) => doc.slug === `${section}/${page}`)
    : undefined;

  const search = (
    <HelpSearch
      docs={docs}
      locale={locale}
      open={searching}
      onOpenChange={setSearching}
    />
  );
  // 阅读页铺满内容区：不套 PageContainer（它带四周留白），目录、正文、大纲直接贴边
  if (reading) {
    return (
      <>
        <HelpReader
          docs={docs}
          sections={sections}
          current={current}
          locale={locale}
          onSearch={() => setSearching(true)}
        />
        {search}
      </>
    );
  }
  return (
    <PageContainer
      title={false}
      // 页面自己有标题与文档集卡片，不再显示面包屑
      breadcrumbRender={false}
    >
      <HelpLanding
        docs={docs}
        sections={sections}
        onSearch={() => setSearching(true)}
      />
      {search}
    </PageContainer>
  );
};

export default HelpPage;
