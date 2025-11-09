
export interface CaseOutput {
  caseSummary: string;
  argumentFor: string;
  argumentAgainst: string;
  verdict?: string;
}

export interface ParsedCaseArguments {
  caseSummary: string;
  argumentFor: string;
  argumentAgainst: string;
}

export interface ParsedVerdict {
    verdict: string;
}
