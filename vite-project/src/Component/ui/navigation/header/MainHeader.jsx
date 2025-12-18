import HeartIcon from "../../../../assets/icons/heart-small.png";
import SearchIcon from "../../../../assets/icons/search.png";
import CartIcon from "../../../../assets/icons/cart1.png";
import Container from "../../../layout/Container";
import NavLinks from "./NavLinks";

function MainHeader() {
  return (
    <div className="mx-auto py-4">
      <Container>
        <div className="flex items-center justify-between gap-2 lg:gap-8">
          <a href="/" className="text-2xl font-bold">
            Exclusive
          </a>

          <NavLinks />

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center w-full bg-white rounded-md pl-2 py-1 max-w-sm shadow-sm">
              <Input type="search" className="bg-transparent text-md w-full" placeholder="Search..." />
              <img src={SearchIcon} alt="Search" className="w-5 h-5 object-contain mr-2" />
            </div>

            <img src={HeartIcon} alt="Wishlist" className="w-7 h-7 object-contain cursor-pointer" />

            <div className="relative cursor-pointer">
              <img src={CartIcon} alt="Cart" className="w-7 h-7 object-contain" />
              <span className="absolute -top-1 -right-1.5 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">0</span>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default MainHeader;
