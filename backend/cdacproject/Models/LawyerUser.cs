using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class LawyerUser
{
    public int LawyerId { get; set; }

    public string FullName { get; set; } = null!;

    public string EmailAddress { get; set; } = null!;

    public string PasswordHash { get; set; } = null!;

    public string? PhoneNumber { get; set; }

    public string BarRegistrationNo { get; set; } = null!;

    public string ExpertiseArea { get; set; } = null!;

    public int ExperienceYears { get; set; }

    public decimal FeePerHearing { get; set; }

    public int HearingsHandled { get; set; }

    public decimal LawyerRating { get; set; }

    public string? LawyerCity { get; set; }

    public string AvailabilityState { get; set; } = null!;

    public bool IsVerified { get; set; }

    public string? LawyerBio { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }

    public virtual ICollection<CaseHearing> CaseHearings { get; set; } = new List<CaseHearing>();

    public virtual ICollection<CaseInvoice> CaseInvoices { get; set; } = new List<CaseInvoice>();

    public virtual ICollection<HearingNote> HearingNotes { get; set; } = new List<HearingNote>();

    public virtual ICollection<LegalCase> LegalCases { get; set; } = new List<LegalCase>();
}
