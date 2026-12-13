export type EvidenceStatus = "verified" | "observed" | "inferred" | "proposed" | "unvalidated";

export type Confidence = "low" | "medium" | "high";

export type EvidenceRecord = {
  id: string;
  title: string;
  status: EvidenceStatus;
  observation: string;
  source: string;
  sourceDate: string;
  confidence: Confidence;
  limit: string;
};
