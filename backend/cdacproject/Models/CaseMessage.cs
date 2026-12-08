using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class CaseMessage
{
    public int MessageId { get; set; }

    public int CaseId { get; set; }

    public string SenderRole { get; set; } = null!;

    public int SenderId { get; set; }

    public string ReceiverRole { get; set; } = null!;

    public int ReceiverId { get; set; }

    public string MessageBody { get; set; } = null!;

    public DateTime SentAt { get; set; }

    public virtual LegalCase Case { get; set; } = null!;
}
