import { Outlet, useNavigation } from 'react-router-dom'
import Cart from '../features/cart/Cart'
import CartOverview from '../features/cart/CartOverview'

import Header from './Header'
import Loader from './Loader'

function AppLayout() {
    const navigation = useNavigation()
    const isLoading = navigation.state === 'loading'

    return (
        <div className="grid h-dvh grid-rows-[auto_1fr_auto] gap-x-4">
            {isLoading && <Loader />}
            {/* {true && <Loader />} */}

            <Header />

            <div className="overflow-scroll">
                <main className="mx-auto max-w-3xl">
                    <h1></h1>
                    <Outlet />
                </main>
            </div>

            <CartOverview />
        </div>
    )
}

export default AppLayout
