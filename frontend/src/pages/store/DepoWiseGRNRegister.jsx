import ListPageTemplate from "../../components/ListPageTemplate";

export default function DepoWiseGRNRegister(){
    return (
        <ListPageTemplate
          title="DEPOWISEGRNREGISTER"
          crumbs={[
            {label:"Dashboard" ,to:"/dashboard"},
            {label:"Store"},
            {label:"Reports"},
            {label:"DepoWiseGRNRegister"}
          ]}
        />
    )
}