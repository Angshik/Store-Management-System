import Breadcrumb from "../components/Breadcrumb";
import Watermark from "../components/Watermark";

export default function Dashboard() {
  return (
    <div>
      <Breadcrumb crumbs={[{ label: "Dashboard" }]} />

      <div
        className="mx-4 rounded-md py-6 px-4 text-center text-white"
        style={{ background: "linear-gradient(135deg, #0d4f4f 0%, #1c7373 100%)" }}
      >
        <h1 className="text-lg sm:text-xl font-semibold">The Durgapur Projects Limited</h1>
        <p className="text-sm mt-1 text-white/90">
          (A Government of West Bengal Enterprise) Administrative Building Durgapur - 713201
        </p>
      </div>

      <Watermark />
    </div>
  );
}
