using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class JudgeInfo
{
    public int JudgeId { get; set; }

    public string JudgeName { get; set; } = null!;

    public int CourtId { get; set; }

    public virtual ICollection<CaseHearing> CaseHearings { get; set; } = new List<CaseHearing>();

    public virtual CourtInfo Court { get; set; } = null!;
}
