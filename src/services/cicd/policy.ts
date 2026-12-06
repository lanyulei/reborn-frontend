/** CicdPolicyService：交付策略、命中记录、豁免、统计。 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { cicdRequest } from './request';
import type {
  CicdPolicy,
  CicdPolicyExemption,
  CicdPolicyExemptionSpec,
  CicdPolicyHit,
  CicdPolicySpec,
  CicdPolicyStats,
  PolicyHitResult,
  PolicyKind,
  PolicyScope,
} from './typingsPolicy';

type Opts = { silent?: boolean };

export interface ListCicdPoliciesParams extends PageQuery {
  kind?: PolicyKind;
  scope?: PolicyScope;
  projectId?: string;
  enabled?: boolean;
}

export async function listCicdPolicies(
  params: ListCicdPoliciesParams,
  options?: Opts,
): Promise<PagedResult<CicdPolicy>> {
  return cicdRequest('/api/v1/cicd/policy', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function getCicdPolicy(
  id: string,
  options?: Opts,
): Promise<{ policy: CicdPolicy }> {
  return cicdRequest(`/api/v1/cicd/policy/${id}`, {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function createCicdPolicy(
  spec: CicdPolicySpec,
): Promise<{ policy: CicdPolicy }> {
  return cicdRequest('/api/v1/cicd/policy', { method: 'POST', data: { spec } });
}

export async function updateCicdPolicy(
  id: string,
  body: { spec: CicdPolicySpec; version: number },
): Promise<{ policy: CicdPolicy }> {
  return cicdRequest(`/api/v1/cicd/policy/${id}`, {
    method: 'PUT',
    data: body,
  });
}

export async function deleteCicdPolicy(id: string): Promise<void> {
  await cicdRequest(`/api/v1/cicd/policy/${id}`, { method: 'DELETE' });
}

export async function listCicdPolicyHits(
  id: string,
  params: PageQuery & { result?: PolicyHitResult; projectId?: string },
  options?: Opts,
): Promise<PagedResult<CicdPolicyHit>> {
  return cicdRequest(`/api/v1/cicd/policy/${id}/hit`, {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function listCicdPolicyExemptions(
  params: PageQuery & {
    policyId?: string;
    projectId?: string;
    activeOnly?: boolean;
  },
  options?: Opts,
): Promise<PagedResult<CicdPolicyExemption>> {
  return cicdRequest('/api/v1/cicd/policy-exemption', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function createCicdPolicyExemption(
  spec: CicdPolicyExemptionSpec,
): Promise<{ exemption: CicdPolicyExemption }> {
  return cicdRequest('/api/v1/cicd/policy-exemption', {
    method: 'POST',
    data: { spec },
  });
}

export async function revokeCicdPolicyExemption(
  id: string,
): Promise<{ exemption: CicdPolicyExemption }> {
  return cicdRequest(`/api/v1/cicd/policy-exemption/${id}:revoke`, {
    method: 'POST',
    data: {},
  });
}

export async function getCicdPolicyStats(
  params: { days?: number; projectId?: string },
  options?: Opts,
): Promise<CicdPolicyStats> {
  return cicdRequest('/api/v1/cicd/policy-stats', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}
