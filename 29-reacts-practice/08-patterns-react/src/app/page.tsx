import Adapter from "@/widgets/Adapter";
import { AccordionList } from "@/widgets/CompoundAccordion/AccordionList";
import { ProductList } from "@/widgets/factory-method/ProductList/ProductList";
import ListItems from "@/widgets/render-props";
import { UsersList } from "@/widgets/Slots/UsersList";

export default function Home() {
  return (
      <main >
        <ProductList/>
        <ListItems/>
        <UsersList/>
        <AccordionList/>
        <Adapter/>
      </main>
  );
}
