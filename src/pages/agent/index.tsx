/**
 * /agent 落地：按权限跳到第一个可访问的子页。
 */
import type React from 'react';
import { AccessLanding, type Landing } from '@/components/RouteTabs';

const LANDINGS: Landing[] = [
  ['canAgentDefinition', '/agent/definition'],
  ['canAgentRun', '/agent/run'],
  ['canAgentSkill', '/agent/skill'],
  ['canAgentMcp', '/agent/mcp'],
  ['canAgentMemory', '/agent/memory'],
  ['canAgentInsight', '/agent/insight'],
];

const AgentIndex: React.FC = () => <AccessLanding landings={LANDINGS} />;

export default AgentIndex;
