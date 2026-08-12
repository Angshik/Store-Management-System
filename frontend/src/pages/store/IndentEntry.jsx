import ListPageTemplate from "../../components/ListPageTemplate";

export default function IndentEntry (){
    return (
        <ListPageTemplate
         title= "IndentEntry"
         crumbs={[
             {label:"Dashboard" ,to:"/dashboard"},
             { label: "Store" },
             { label: "Transaction" },
             { label: "Indent Entry" },
         ]}
        />
    );
}