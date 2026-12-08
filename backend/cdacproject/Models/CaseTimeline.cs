using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class CaseTimeline
{
    public int TimelineId { get; set; }

    public int CaseId { get; set; }

    public string? ActorRole { get; set; }

    public int? ActorId { get; set; }

    public string EventKind { get; set; } = null!;

    public string EventDetail { get; set; } = null!;

    public DateTime EventAt { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual LegalCase Case { get; set; } = null!;
}
