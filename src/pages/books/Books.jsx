import { useContext } from "react";
import { BooksContext } from "../../component/contex/BookContex";
import 'react-tabs/style/react-tabs.css';
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import ListtedReadList from "../../component/ListtedReadList/ListtedReadList";
import ListtedWishList from "../../component/ListtedWishList/ListtedWishList";


const Books = () => {

    const {sroredBook,wishList} = useContext(BooksContext)
        console.log(sroredBook,wishList,'bookcontext');
        
    return (
        <div className="max-w-6xl mx-auto my-4">
           
             <Tabs>
    <TabList>
      <Tab>Read List</Tab>
      <Tab>wish List</Tab>
    </TabList>

    <TabPanel>
      <ListtedReadList></ListtedReadList>
    </TabPanel>
    <TabPanel>
        <ListtedWishList></ListtedWishList>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default Books;