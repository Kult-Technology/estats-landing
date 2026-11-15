import { COMPANY } from "../lib/company";

// The postcode and city never part across a line; the hyphen in "15-025" would otherwise break it after
// "15-".
export function CompanyAddress() {
  return (
    <>
      {COMPANY.street},{" "}
      <span style={{ whiteSpace: "nowrap" }}>
        {COMPANY.postcode} {COMPANY.city}
      </span>
    </>
  );
}
