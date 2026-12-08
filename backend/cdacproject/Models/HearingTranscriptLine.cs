using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class HearingTranscriptLine
{
    public long LineId { get; set; }

    public int HearingId { get; set; }

    public int LineOrder { get; set; }

    public TimeOnly SpokenAt { get; set; }

    public string SpeakerName { get; set; } = null!;

    public string SpokenText { get; set; } = null!;

    public virtual CaseHearing Hearing { get; set; } = null!;
}
