using System;

public class InputValue
{
	public string FullName { get; set; } = string.Empty;
	public string Email { get; set; } = string.Empty;
	public string Phone { get; set; } = string.Empty;
	public string City { get; set; } = string.Empty;
}
abstract public class Lawyer_type : InputValue
{
	public string BarRegistrationNo { get; set; } = string.Empty;
	public string Specialization { get; set; } = string.Empty;
	public int ExperienceYears { get; set; }
	public decimal FeePerHearing { get; set; }
	public abstract void DisplayLawyerInfo();
}
public class Lawyer
{
	public int LawyerId { get; set; }
	public string FullName { get; set; } = string.Empty;
	public string Email { get; set; } = string.Empty;
	public string Phone { get; set; } = string.Empty;
	public string BarRegistrationNo { get; set; } = string.Empty;
	public string Specialization { get; set; } = string.Empty;
	public int ExperienceYears { get; set; }
	public decimal FeePerHearing { get; set; }
	public int HearingsHandled { get; set; }
	public double Rating { get; set; }
	public string City { get; set; } = string.Empty;
	public string AvailabilityStatus { get; set; } = string.Empty;
	public bool IsVerified { get; set; }
	public string Bio { get; set; } = string.Empty;
}

// input by lawyer and client 
// common field = nothing 
//creating seperate input_value class so as to increase or decrease input parameteres in both areas 
public class PropertyLawyer : Lawyer_type
{
	public PropertyLawyer()
	{
		Specialization = "Property";
	}

	public override void DisplayLawyerInfo()
	{
		Console.WriteLine($"[Property Lawyer] {FullName} | City: {City} | Fee: {FeePerHearing}");
	}
}

public class CriminalLawyer : Lawyer_type
{
	public CriminalLawyer()
	{
		Specialization = "Criminal";
	}

	public override void DisplayLawyerInfo()
	{
		Console.WriteLine($"[Criminal Lawyer] {FullName} | City: {City} | Fee: {FeePerHearing}");
	}
}

public class FamilyLawyer : Lawyer_type
{
	public FamilyLawyer()
	{
		Specialization = "Family";
	}

	public override void DisplayLawyerInfo()
	{
		Console.WriteLine($"[Family Lawyer] {FullName} | City: {City} | Fee: {FeePerHearing}");
	}
}

public class ClientInput : InputValue
{
	public string CaseType { get; set; } = string.Empty;
	public decimal Budget { get; set; }
	public string Description { get; set; } = string.Empty;
}

public class LawyerInput : Lawyer_type
{
	public string BarRegistrationNo { get; set; } = string.Empty;
	public string Specialization { get; set; } = string.Empty;
	public int ExperienceYears { get; set; }
	public decimal FeePerHearing { get; set; }

	public override void DisplayLawyerInfo()
	{
		throw new NotImplementedException();
	}
}