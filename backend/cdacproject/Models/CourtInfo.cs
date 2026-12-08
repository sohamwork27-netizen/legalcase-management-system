using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class CourtInfo
{
    public int CourtId { get; set; }

    public string CourtName { get; set; } = null!;

    public string CourtCity { get; set; } = null!;

    public virtual ICollection<CaseHearing> CaseHearings { get; set; } = new List<CaseHearing>();

    public virtual ICollection<JudgeInfo> JudgeInfos { get; set; } = new List<JudgeInfo>();
}
