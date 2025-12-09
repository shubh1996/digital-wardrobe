import WardrobeGrid from "@/components/WardrobeGrid";

export default function Home() {
  return (
    <>
      <div style={{ marginBottom: '24px' }}>
        <h2 className="text-h1 text-gradient">My Closet</h2>
        <p className="text-sm">Manage your digital wardrobe</p>
      </div>
      <WardrobeGrid />
    </>
  );
}
