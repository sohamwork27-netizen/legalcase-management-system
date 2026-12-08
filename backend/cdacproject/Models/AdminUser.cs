using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class AdminUser
{
    public int AdminId { get; set; }

    public string FullName { get; set; } = null!;

    public string EmailAddress { get; set; } = null!;

    public string PasswordHash { get; set; } = null!;

    public string? PhoneNumber { get; set; }

    public string? JobTitle { get; set; }

    public string? DepartmentName { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }

    public virtual ICollection<LegalCase> LegalCases { get; set; } = new List<LegalCase>();
}
