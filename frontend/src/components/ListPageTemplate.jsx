import Breadcrumb from "./Breadcrumb";
import PageActionBar from "./PageActionBar";
import Watermark from "./Watermark";

export default function ListPageTemplate({ title, crumbs }) {
  return (
    <div>
      <Breadcrumb crumbs={crumbs} />
      <PageActionBar title={title} />

      <div className="px-4 pt-4">
        <h2 className="text-sm font-medium text-gray-700">Search Results</h2>
      </div>

      <Watermark />

      <p className="text-center text-sm font-medium text-gray-800 -mt-10 pb-10">
        No records available.
      </p>
    </div>
  );
}
