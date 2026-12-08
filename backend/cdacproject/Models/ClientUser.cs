using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class ClientUser
{
    public int ClientId { get; set; }

    public string FullName { get; set; } = null!;

    public string EmailAddress { get; set; } = null!;

    public string PasswordHash { get; set; } = null!;

    public string? PhoneNumber { get; set; }

    public DateOnly? BirthDate { get; set; }

    public string? ClientAddress { get; set; }

    public string? GovtIdNumber { get; set; }

    public string? ClientRemarks { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }

    public virtual ICollection<CaseInvoice> CaseInvoices { get; set; } = new List<CaseInvoice>();

    public virtual ICollection<LegalCase> LegalCases { get; set; } = new List<LegalCase>();
}
