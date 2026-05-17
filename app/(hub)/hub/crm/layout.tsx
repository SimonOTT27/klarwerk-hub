import CrmNav from "@/components/crm/CrmNav";

export default function CrmLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <CrmNav />
      {children}
    </div>
  );
}
