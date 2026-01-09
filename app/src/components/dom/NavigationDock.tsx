const NavigationDock = () => {

  const menus = [{ name: "Home", href: "#home" }, { name: "About", href: "#about" }, { name: "Projects", href: "#projects" }, { name: "Contact", href: "#contact" }];

  return (
    <div>
      <div className="fixed bottom-5 left-1/2 transform -translate-x-1/2 bg-white/25 backdrop-blur-md rounded-full px-4 py-2 shadow-xl flex space-x-10">
        {/* Navigation items go here */}
        {menus.map((menu) => (
          <a
            key={menu.name}
            href={menu.href}
            className="text-gray-700 px-1 rounded-full hover:text-gray-900 hover:bg-blue-500 hover:text-white"
            onPointerEnter={(e) => {
              console.log(e)
            }}
          >
            {menu.name}
          </a>
        ))}
      </div>
      <SelectedMenuItemBackground />
    </div>
  );
};

export default NavigationDock;

const SelectedMenuItemBackground = () => {
  return (
    <div className=" w-full bg-blue-500 rounded-full z-1" />
  );
}