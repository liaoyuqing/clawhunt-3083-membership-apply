import type { JoinSubmitPayload, UtmParams } from "../types";

/** 演示辅助：把「本次提交的请求体」与「返回结果」留在 sessionStorage，供人工核查 utm 与 duplicate 规则。
 *  仅演示环境使用；真实后端联调时应当去掉，改看服务端日志。 */
export const TRACE_KEY = "join.trace.v1";
export const DUPLICATE_MOBILE = "13900001111";

export interface SubmitTrace {
  submitted_at: string;
  utm: UtmParams;
  payload: JoinSubmitPayload;
  result_status: "created" | "duplicate";
  application_no: string;
}

export function recordTrace(payload: JoinSubmitPayload, status: "created" | "duplicate", applicationNo: string): void {
  try {
    const trace: SubmitTrace = {
      submitted_at: new Date().toISOString(),
      utm: payload.utm,
      payload,
      result_status: status,
      application_no: applicationNo
    };
    window.sessionStorage.setItem(TRACE_KEY, JSON.stringify(trace));
  } catch {
    /* 演示辅助失败不影响提交 */
  }
}
