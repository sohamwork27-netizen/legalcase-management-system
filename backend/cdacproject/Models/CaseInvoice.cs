using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class CaseInvoice
{
    public int InvoiceId { get; set; }

    public int CaseId { get; set; }

    public int ClientId { get; set; }

    public int LawyerId { get; set; }

    public decimal InvoiceAmount { get; set; }

    public string PaymentState { get; set; } = null!;

    public DateOnly? InvoiceDate { get; set; }

    public DateOnly? DueDate { get; set; }

    public virtual LegalCase Case { get; set; } = null!;

    public virtual ClientUser Client { get; set; } = null!;

    public virtual ICollection<InvoicePayment> InvoicePayments { get; set; } = new List<InvoicePayment>();

    public virtual LawyerUser Lawyer { get; set; } = null!;
}
