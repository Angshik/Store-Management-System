import ListPageTemplate from "../../components/ListPageTemplate";

export default function DepoMaster() {
  return (
    <ListPageTemplate
      title="Depo Master"
      crumbs={[
        { label: "Dashboard", to: "/dashboard" },
        { label: "Store" },
        { label: "Master" },
        { label: "Depo Master" },
      ]}
    />
  );
}
