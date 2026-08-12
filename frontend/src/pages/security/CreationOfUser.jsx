import ListPageTemplate from "../../components/ListPageTemplate";

export default function CreationOfUser() {
  return (
    <ListPageTemplate
      title="Creation of User"
      crumbs={[
        { label: "Dashboard", to: "/dashboard" },
        { label: "Security" },
        { label: "Transaction" },
        { label: "Creation of User" },
      ]}
    />
  );
}
