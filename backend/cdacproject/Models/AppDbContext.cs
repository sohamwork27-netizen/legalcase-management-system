using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace LegalApp.Data;

public partial class AppDbContext : DbContext
{
    public AppDbContext()
    {
    }

    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<AdminUser> AdminUsers { get; set; }

    public virtual DbSet<CaseDocument> CaseDocuments { get; set; }

    public virtual DbSet<CaseHearing> CaseHearings { get; set; }

    public virtual DbSet<CaseInvoice> CaseInvoices { get; set; }

    public virtual DbSet<CaseMessage> CaseMessages { get; set; }

    public virtual DbSet<CaseTimeline> CaseTimelines { get; set; }

    public virtual DbSet<ClientUser> ClientUsers { get; set; }

    public virtual DbSet<CourtInfo> CourtInfos { get; set; }

    public virtual DbSet<HearingNote> HearingNotes { get; set; }

    public virtual DbSet<HearingTranscriptLine> HearingTranscriptLines { get; set; }

    public virtual DbSet<InvoicePayment> InvoicePayments { get; set; }

    public virtual DbSet<JudgeInfo> JudgeInfos { get; set; }

    public virtual DbSet<LawyerUser> LawyerUsers { get; set; }

    public virtual DbSet<LegalCase> LegalCases { get; set; }

    public virtual DbSet<UserNotification> UserNotifications { get; set; }

    public virtual DbSet<VwApprovedNotesForClient> VwApprovedNotesForClients { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        if (!optionsBuilder.IsConfigured)
        {
            optionsBuilder.UseSqlServer("Data Source=SOHAM99296D6;Initial Catalog=LegalCaseDB;Integrated Security=True;TrustServerCertificate=True");
        }
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<AdminUser>(entity =>
        {
            entity.HasKey(e => e.AdminId);

            entity.ToTable("AdminUser", "lcms");

            entity.HasIndex(e => e.EmailAddress).IsUnique();

            entity.Property(e => e.CreatedAt).HasDefaultValueSql("(sysutcdatetime())");
            entity.Property(e => e.DepartmentName).HasMaxLength(100);
            entity.Property(e => e.EmailAddress).HasMaxLength(150);
            entity.Property(e => e.FullName).HasMaxLength(100);
            entity.Property(e => e.JobTitle).HasMaxLength(100);
            entity.Property(e => e.PasswordHash).HasMaxLength(255);
            entity.Property(e => e.PhoneNumber).HasMaxLength(20);
            entity.Property(e => e.UpdatedAt).HasDefaultValueSql("(sysutcdatetime())");
        });

        modelBuilder.Entity<CaseDocument>(entity =>
        {
            entity.HasKey(e => e.DocumentId);

            entity.ToTable("CaseDocument", "lcms");

            entity.Property(e => e.DocVersionNo).HasDefaultValue(1);
            entity.Property(e => e.DocumentKind).HasMaxLength(50);
            entity.Property(e => e.FileName).HasMaxLength(200);
            entity.Property(e => e.FilePath).HasMaxLength(400);
            entity.Property(e => e.UploadedAt).HasDefaultValueSql("(sysutcdatetime())");
            entity.Property(e => e.UploaderRole).HasMaxLength(10);

            entity.HasOne(d => d.Case).WithMany(p => p.CaseDocuments)
                .HasForeignKey(d => d.CaseId)
                .OnDelete(DeleteBehavior.ClientSetNull);

            entity.HasOne(d => d.SourceNote).WithMany(p => p.CaseDocuments)
                .HasForeignKey(d => d.SourceNoteId);
        });

        modelBuilder.Entity<CaseHearing>(entity =>
        {
            entity.HasKey(e => e.HearingId);

            entity.ToTable("CaseHearing", "lcms");

            entity.HasIndex(e => e.CaseId, "IX_CaseHearing_CaseId");

            entity.Property(e => e.CourtRoomNo).HasMaxLength(50);
            entity.Property(e => e.CreatedAt).HasDefaultValueSql("(sysutcdatetime())");
            entity.Property(e => e.HearingKind).HasMaxLength(50);
            entity.Property(e => e.HearingRemarks).HasMaxLength(500);
            entity.Property(e => e.HearingStatus)
                .HasMaxLength(20)
                .HasDefaultValue("Scheduled");

            entity.HasOne(d => d.Case).WithMany(p => p.CaseHearings)
                .HasForeignKey(d => d.CaseId)
                .OnDelete(DeleteBehavior.ClientSetNull);

            entity.HasOne(d => d.Court).WithMany(p => p.CaseHearings)
                .HasForeignKey(d => d.CourtId)
                .OnDelete(DeleteBehavior.ClientSetNull);

            entity.HasOne(d => d.Judge).WithMany(p => p.CaseHearings)
                .HasForeignKey(d => d.JudgeId);

            entity.HasOne(d => d.Lawyer).WithMany(p => p.CaseHearings)
                .HasForeignKey(d => d.LawyerId)
                .OnDelete(DeleteBehavior.ClientSetNull);
        });

        modelBuilder.Entity<CaseInvoice>(entity =>
        {
            entity.HasKey(e => e.InvoiceId);

            entity.ToTable("CaseInvoice", "lcms");

            entity.Property(e => e.InvoiceAmount).HasColumnType("decimal(12, 2)");
            entity.Property(e => e.PaymentState)
                .HasMaxLength(15)
                .HasDefaultValue("Pending");

            entity.HasOne(d => d.Case).WithMany(p => p.CaseInvoices)
                .HasForeignKey(d => d.CaseId)
                .OnDelete(DeleteBehavior.ClientSetNull);

            entity.HasOne(d => d.Client).WithMany(p => p.CaseInvoices)
                .HasForeignKey(d => d.ClientId)
                .OnDelete(DeleteBehavior.ClientSetNull);

            entity.HasOne(d => d.Lawyer).WithMany(p => p.CaseInvoices)
                .HasForeignKey(d => d.LawyerId)
                .OnDelete(DeleteBehavior.ClientSetNull);
        });

        modelBuilder.Entity<CaseMessage>(entity =>
        {
            entity.HasKey(e => e.MessageId);

            entity.ToTable("CaseMessage", "lcms");

            entity.Property(e => e.ReceiverRole).HasMaxLength(10);
            entity.Property(e => e.SenderRole).HasMaxLength(10);
            entity.Property(e => e.SentAt).HasDefaultValueSql("(sysutcdatetime())");

            entity.HasOne(d => d.Case).WithMany(p => p.CaseMessages)
                .HasForeignKey(d => d.CaseId)
                .OnDelete(DeleteBehavior.ClientSetNull);
        });

        modelBuilder.Entity<CaseTimeline>(entity =>
        {
            entity.HasKey(e => e.TimelineId);

            entity.ToTable("CaseTimeline", "lcms");

            entity.HasIndex(e => new { e.CaseId, e.EventAt }, "IX_CaseTimeline_CaseId");

            entity.Property(e => e.ActorRole).HasMaxLength(10);
            entity.Property(e => e.CreatedAt).HasDefaultValueSql("(sysutcdatetime())");
            entity.Property(e => e.EventAt).HasDefaultValueSql("(sysutcdatetime())");
            entity.Property(e => e.EventDetail).HasMaxLength(300);
            entity.Property(e => e.EventKind).HasMaxLength(50);

            entity.HasOne(d => d.Case).WithMany(p => p.CaseTimelines)
                .HasForeignKey(d => d.CaseId)
                .OnDelete(DeleteBehavior.ClientSetNull);
        });

        modelBuilder.Entity<ClientUser>(entity =>
        {
            entity.HasKey(e => e.ClientId);

            entity.ToTable("ClientUser", "lcms");

            entity.HasIndex(e => e.EmailAddress).IsUnique();

            entity.Property(e => e.ClientAddress).HasMaxLength(250);
            entity.Property(e => e.ClientRemarks).HasMaxLength(500);
            entity.Property(e => e.CreatedAt).HasDefaultValueSql("(sysutcdatetime())");
            entity.Property(e => e.EmailAddress).HasMaxLength(150);
            entity.Property(e => e.FullName).HasMaxLength(100);
            entity.Property(e => e.GovtIdNumber).HasMaxLength(50);
            entity.Property(e => e.PasswordHash).HasMaxLength(255);
            entity.Property(e => e.PhoneNumber).HasMaxLength(20);
            entity.Property(e => e.UpdatedAt).HasDefaultValueSql("(sysutcdatetime())");
        });

        modelBuilder.Entity<CourtInfo>(entity =>
        {
            entity.HasKey(e => e.CourtId);

            entity.ToTable("CourtInfo", "lcms");

            entity.Property(e => e.CourtCity).HasMaxLength(80);
            entity.Property(e => e.CourtName).HasMaxLength(150);
        });

        modelBuilder.Entity<HearingNote>(entity =>
        {
            entity.HasKey(e => e.NoteId);

            entity.ToTable("HearingNote", "lcms");

            entity.HasIndex(e => e.HearingId, "IX_HearingNote_HearingId");

            entity.Property(e => e.AiModelName).HasMaxLength(80);
            entity.Property(e => e.CreatedAt).HasDefaultValueSql("(sysutcdatetime())");

            entity.HasOne(d => d.ApprovedByLawyer).WithMany(p => p.HearingNotes)
                .HasForeignKey(d => d.ApprovedByLawyerId);

            entity.HasOne(d => d.Hearing).WithMany(p => p.HearingNotes)
                .HasForeignKey(d => d.HearingId)
                .OnDelete(DeleteBehavior.ClientSetNull);
        });

        modelBuilder.Entity<HearingTranscriptLine>(entity =>
        {
            entity.HasKey(e => e.LineId);

            entity.ToTable("HearingTranscriptLine", "lcms");

            entity.HasIndex(e => new { e.HearingId, e.LineOrder }, "UQ_TranscriptLine_Order").IsUnique();

            entity.Property(e => e.SpeakerName).HasMaxLength(100);

            entity.HasOne(d => d.Hearing).WithMany(p => p.HearingTranscriptLines)
                .HasForeignKey(d => d.HearingId);
        });

        modelBuilder.Entity<InvoicePayment>(entity =>
        {
            entity.HasKey(e => e.PaymentId);

            entity.ToTable("InvoicePayment", "lcms");

            entity.HasIndex(e => e.GatewayTxnId).IsUnique();

            entity.Property(e => e.GatewayTxnId).HasMaxLength(60);
            entity.Property(e => e.PaidAmount).HasColumnType("decimal(12, 2)");
            entity.Property(e => e.PayMethod).HasMaxLength(30);
            entity.Property(e => e.PayState).HasMaxLength(15);
            entity.Property(e => e.ReceiptPath).HasMaxLength(300);

            entity.HasOne(d => d.Invoice).WithMany(p => p.InvoicePayments)
                .HasForeignKey(d => d.InvoiceId)
                .OnDelete(DeleteBehavior.ClientSetNull);
        });

        modelBuilder.Entity<JudgeInfo>(entity =>
        {
            entity.HasKey(e => e.JudgeId);

            entity.ToTable("JudgeInfo", "lcms");

            entity.Property(e => e.JudgeName).HasMaxLength(120);

            entity.HasOne(d => d.Court).WithMany(p => p.JudgeInfos)
                .HasForeignKey(d => d.CourtId)
                .OnDelete(DeleteBehavior.ClientSetNull);
        });

        modelBuilder.Entity<LawyerUser>(entity =>
        {
            entity.HasKey(e => e.LawyerId);

            entity.ToTable("LawyerUser", "lcms");

            entity.HasIndex(e => e.BarRegistrationNo).IsUnique();

            entity.HasIndex(e => e.EmailAddress).IsUnique();

            entity.Property(e => e.AvailabilityState)
                .HasMaxLength(20)
                .HasDefaultValue("Available");
            entity.Property(e => e.BarRegistrationNo).HasMaxLength(50);
            entity.Property(e => e.CreatedAt).HasDefaultValueSql("(sysutcdatetime())");
            entity.Property(e => e.EmailAddress).HasMaxLength(150);
            entity.Property(e => e.ExpertiseArea).HasMaxLength(80);
            entity.Property(e => e.FeePerHearing).HasColumnType("decimal(10, 2)");
            entity.Property(e => e.FullName).HasMaxLength(100);
            entity.Property(e => e.LawyerBio).HasMaxLength(500);
            entity.Property(e => e.LawyerCity).HasMaxLength(80);
            entity.Property(e => e.LawyerRating).HasColumnType("decimal(2, 1)");
            entity.Property(e => e.PasswordHash).HasMaxLength(255);
            entity.Property(e => e.PhoneNumber).HasMaxLength(20);
            entity.Property(e => e.UpdatedAt).HasDefaultValueSql("(sysutcdatetime())");
        });

        modelBuilder.Entity<LegalCase>(entity =>
        {
            entity.HasKey(e => e.CaseId);

            entity.ToTable("LegalCase", "lcms");

            entity.HasIndex(e => e.CaseStatus, "IX_LegalCase_CaseStatus");

            entity.HasIndex(e => e.ClientId, "IX_LegalCase_ClientId");

            entity.HasIndex(e => e.LawyerId, "IX_LegalCase_LawyerId");

            entity.Property(e => e.CaseCategory).HasMaxLength(80);
            entity.Property(e => e.CasePriority)
                .HasMaxLength(10)
                .HasDefaultValue("Medium");
            entity.Property(e => e.CaseStatus)
                .HasMaxLength(30)
                .HasDefaultValue("Submitted");
            entity.Property(e => e.CaseTitle).HasMaxLength(200);
            entity.Property(e => e.ClientBudget).HasColumnType("decimal(12, 2)");
            entity.Property(e => e.CreatedAt).HasDefaultValueSql("(sysutcdatetime())");
            entity.Property(e => e.FilingDate).HasDefaultValueSql("(CAST(sysutcdatetime() AS date))");
            entity.Property(e => e.RejectionReason).HasMaxLength(500);
            entity.Property(e => e.UpdatedAt).HasDefaultValueSql("(sysutcdatetime())");

            entity.HasOne(d => d.Client).WithMany(p => p.LegalCases)
                .HasForeignKey(d => d.ClientId)
                .OnDelete(DeleteBehavior.ClientSetNull);

            entity.HasOne(d => d.Lawyer).WithMany(p => p.LegalCases)
                .HasForeignKey(d => d.LawyerId)
                .OnDelete(DeleteBehavior.ClientSetNull);

            entity.HasOne(d => d.VerifiedByAdmin).WithMany(p => p.LegalCases)
                .HasForeignKey(d => d.VerifiedByAdminId);
        });

        modelBuilder.Entity<UserNotification>(entity =>
        {
            entity.HasKey(e => e.NotificationId);

            entity.ToTable("UserNotification", "lcms");

            entity.Property(e => e.CreatedAt).HasDefaultValueSql("(sysutcdatetime())");
            entity.Property(e => e.NoticeKind).HasMaxLength(30);
            entity.Property(e => e.NoticeText).HasMaxLength(500);
            entity.Property(e => e.NoticeTitle).HasMaxLength(150);
            entity.Property(e => e.TargetRole).HasMaxLength(10);

            entity.HasOne(d => d.Case).WithMany(p => p.UserNotifications)
                .HasForeignKey(d => d.CaseId);
        });

        modelBuilder.Entity<VwApprovedNotesForClient>(entity =>
        {
            entity
                .HasNoKey()
                .ToView("vw_ApprovedNotesForClient", "lcms");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
