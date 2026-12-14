// Human approval gates: storyboard -> visual direction -> preview -> final.
export type Gate = "storyboard" | "visual-direction" | "preview";
export type Status = "pending" | "approved" | "rejected" | "revision-requested";
export interface Approval { gate: Gate; status: Status; note?: string; at?: string; }
export class ApprovalManager {
  private state: Record<Gate, Approval> = {
    "storyboard": {gate:"storyboard",status:"pending"},
    "visual-direction": {gate:"visual-direction",status:"pending"},
    "preview": {gate:"preview",status:"pending"}};
  set(gate: Gate, status: Status, note?: string) {
    this.state[gate] = {gate, status, note, at: new Date().toISOString()};}
  canRenderFinal(): boolean {
    return Object.values(this.state).every(a => a.status === "approved");}
}
