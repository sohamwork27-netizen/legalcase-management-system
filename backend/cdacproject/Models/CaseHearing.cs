using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class CaseHearing
{
    public int HearingId { get; set; }

    public int CaseId { get; set; }

    public int CourtId { get; set; }

    public int? JudgeId { get; set; }

    public int LawyerId { get; set; }

    public DateOnly HearingDate { get; set; }

    public TimeOnly? ScheduledStart { get; set; }

    public TimeOnly? ScheduledEnd { get; set; }

    public string? CourtRoomNo { get; set; }

    public string? HearingKind { get; set; }

    public string HearingStatus { get; set; } = null!;

    public string? HearingRemarks { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual LegalCase Case { get; set; } = null!;

    public virtual CourtInfo Court { get; set; } = null!;

    public virtual ICollection<HearingNote> HearingNotes { get; set; } = new List<HearingNote>();

    public virtual ICollection<HearingTranscriptLine> HearingTranscriptLines { get; set; } = new List<HearingTranscriptLine>();

    public virtual JudgeInfo? Judge { get; set; }

    public virtual LawyerUser Lawyer { get; set; } = null!;
}
