using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class VwApprovedNotesForClient
{
    public int ClientId { get; set; }

    public int CaseId { get; set; }

    public int HearingId { get; set; }

    public DateOnly HearingDate { get; set; }

    public int NoteId { get; set; }

    public string FinalText { get; set; } = null!;

    public DateTime? ApprovedAt { get; set; }
}
