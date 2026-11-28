import {BrowserRouter} from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const Routing  = () => {
    // return(
    //     <BrowserRouter>
    //     <Header/>
    //     <Footer/>
    //     </BrowserRouter>
    // )
    return(
        <BrowserRouter forceRefresh={true}>
            <Header/>
            {/* <Route exact path="/" component={Home}/>
            <Route path="/list/:id" component={ListingApi}/>
            <Route path="/details/:id" component={DetailComponent}/>
            <Route path="/booking/:hotel_name" component={PlaceBooking}/>
            <Route path="/viewBooking" component={BookingComponent}/> */}
            <Footer/>
        </BrowserRouter>
    )
}

export default Routing;