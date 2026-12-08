using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class UserNotification
{
    public int NotificationId { get; set; }

    public string TargetRole { get; set; } = null!;

    public int TargetUserId { get; set; }

    public int? CaseId { get; set; }

    public string NoticeTitle { get; set; } = null!;

    public string NoticeText { get; set; } = null!;

    public string? NoticeKind { get; set; }

    public bool IsRead { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual LegalCase? Case { get; set; }
}
