using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class InvoicePayment
{
    public int PaymentId { get; set; }

    public int InvoiceId { get; set; }

    public decimal PaidAmount { get; set; }

    public string? PayMethod { get; set; }

    public string? GatewayTxnId { get; set; }

    public string PayState { get; set; } = null!;

    public DateOnly? PaidOn { get; set; }

    public string? ReceiptPath { get; set; }

    public virtual CaseInvoice Invoice { get; set; } = null!;
}
