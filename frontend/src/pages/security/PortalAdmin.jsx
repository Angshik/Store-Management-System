import ListPageTemplate from "../../components/ListPageTemplate";

export default function PortalAdmin() {
  return (
    <ListPageTemplate
      title="Portal Admin"
      crumbs={[
        { label: "Dashboard", to: "/dashboard" },
        { label: "Security" },
        { label: "Transaction" },
        { label: "Portal Admin" },
      ]}
    />
  );
}
