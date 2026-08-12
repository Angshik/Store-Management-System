import ListPageTemplate from "../../components/ListPageTemplate";

export default function ResetLoginPassword() {
  return (
    <ListPageTemplate
      title="Reset Login Password"
      crumbs={[
        { label: "Dashboard", to: "/dashboard" },
        { label: "Security" },
        { label: "Transaction" },
        { label: "Reset Login Password" },
      ]}
    />
  );
}
