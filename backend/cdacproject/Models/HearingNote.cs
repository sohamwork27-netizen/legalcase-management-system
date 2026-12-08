using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class HearingNote
{
    public int NoteId { get; set; }

    public int HearingId { get; set; }

    public string AiSummary { get; set; } = null!;

    public string FinalText { get; set; } = null!;

    public string? AiModelName { get; set; }

    public bool IsApproved { get; set; }

    public int? ApprovedByLawyerId { get; set; }

    public DateTime? ApprovedAt { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual LawyerUser? ApprovedByLawyer { get; set; }

    public virtual ICollection<CaseDocument> CaseDocuments { get; set; } = new List<CaseDocument>();

    public virtual CaseHearing Hearing { get; set; } = null!;
}
