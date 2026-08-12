import ListPageTemplate from "../../components/ListPageTemplate";

export default function ChangeLoginPassword() {
  return (
    <ListPageTemplate
      title="Change Login Password"
      crumbs={[
        { label: "Dashboard", to: "/dashboard" },
        { label: "Security" },
        { label: "Transaction" },
        { label: "Change Login Password" },
      ]}
    />
  );
}
