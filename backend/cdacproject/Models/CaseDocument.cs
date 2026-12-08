using System;
using System.Collections.Generic;

namespace LegalApp.Data;

public partial class CaseDocument
{
    public int DocumentId { get; set; }

    public int CaseId { get; set; }

    public string UploaderRole { get; set; } = null!;

    public int? UploaderId { get; set; }

    public string FileName { get; set; } = null!;

    public string FilePath { get; set; } = null!;

    public string DocumentKind { get; set; } = null!;

    public int DocVersionNo { get; set; }

    public int? SourceNoteId { get; set; }

    public DateTime UploadedAt { get; set; }

    public virtual LegalCase Case { get; set; } = null!;

    public virtual HearingNote? SourceNote { get; set; }
}
