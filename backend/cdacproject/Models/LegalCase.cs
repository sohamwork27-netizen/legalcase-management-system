using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class LegalCase
{
    public int CaseId { get; set; }

    public int ClientId { get; set; }

    public int LawyerId { get; set; }

    public int? VerifiedByAdminId { get; set; }

    public string CaseTitle { get; set; } = null!;

    public string? CaseDescription { get; set; }

    public string CaseCategory { get; set; } = null!;

    public string CaseStatus { get; set; } = null!;

    public string CasePriority { get; set; } = null!;

    public decimal ClientBudget { get; set; }

    public DateOnly FilingDate { get; set; }

    public DateOnly? NextHearingDate { get; set; }

    public DateTime? VerifiedAt { get; set; }

    public string? RejectionReason { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }

    public virtual ICollection<CaseDocument> CaseDocuments { get; set; } = new List<CaseDocument>();

    public virtual ICollection<CaseHearing> CaseHearings { get; set; } = new List<CaseHearing>();

    public virtual ICollection<CaseInvoice> CaseInvoices { get; set; } = new List<CaseInvoice>();

    public virtual ICollection<CaseMessage> CaseMessages { get; set; } = new List<CaseMessage>();

    public virtual ICollection<CaseTimeline> CaseTimelines { get; set; } = new List<CaseTimeline>();

    public virtual ClientUser Client { get; set; } = null!;

    public virtual LawyerUser Lawyer { get; set; } = null!;

    public virtual ICollection<UserNotification> UserNotifications { get; set; } = new List<UserNotification>();

    public virtual AdminUser? VerifiedByAdmin { get; set; }
}
