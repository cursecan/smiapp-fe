import {  Envelope, Persons, House, MapPin, Bell, Circles5Random, Rocket, Flask, LogoDocker, Megaphone, Mug, ArrowRightFromSquare, CircleDollar, Layers3Diagonal, DisplayPulse, PersonMagnifier } from "@gravity-ui/icons"
import { useAuth } from "../auth/AuthProvider"
import { Avatar, Badge, Button, Description, Label, Popover, Surface } from "@heroui/react"
import { Link, useLocation, useNavigate } from "@tanstack/react-router"
import NotoficationBadge from "./NotoficationBadge"


const NavButton = ({icon, name, to, active=false}) => {
    return (
        <Link to={to} className={`button button--full-width flex rounded-xl justify-start ${active ? 'bg-black text-white' : 'bg-accent/0'}`}>
            {
                icon && icon
            }
            <div className="flex-1 text-left">{name}</div>
        </Link>
    )
}


const AssideBar = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const { logout, user } = useAuth()
    return (
        <div className="fixed left-0 top-0 w-90 h-screen p-2 flex flex-col">
            <Surface className="flex-1 overflow-hidden flex text-sm flex-col h-full shadow-xl rounded-xl">
                <div className="">
                    <div className="p-4 flex items-center">
                        <div className="flex-1">
                            <div className="font-bold text-xl">SMILE</div>
                            <Description>Digital Marine Ecosystem</Description>
                            {/* Sea Management Integrated Lifecycle Environment */}
                        </div>
                        <NotoficationBadge />
                    </div>
                </div>
                <div className="flex-1 overflow-auto">
                    <ul className="px-4 space-y-6">
                        <li>
                            <div className="text-xs mb-2">Home</div>
                            <div className="space-y-0">
                                <NavButton active={location.pathname.includes('/dashboard')} to={'/dashboard'} onPress={() => navigate({to: '/dashboard'})} icon={<House />} name={'Home'} />
                                <NavButton active={location.pathname.includes('/monitoring')} to={'/monitoring'} onPress={() => navigate({to: '/monitoring'})} icon={<DisplayPulse />} name={'Monitoring'} />
                                <NavButton active={location.pathname.includes('/komersial/email')} to={'/komersial/email'} onPress={() => navigate({to: '/komersial/email'})}  icon={<Envelope />} name={'Email'} />
                                <NavButton active={location.pathname.includes('/komersial/penawaran')} to={'/komersial/penawaran'} onPress={() => navigate({to: '/komersial/penawaran'})} icon={<Circles5Random />} name={'Penawaran'} />
                                {/* <NavButton active={location.pathname.includes('/oprasional/oprasional')} to={'/oprasional/oprasional'} onPress={() => navigate({to: '/oprasional/oprasional'})} icon={<Circles5Random />} icon={<Rocket />} name={'Operasional'} />
                                <NavButton active={location.pathname.includes('/oprasional/casbon')}  to={'/oprasional/casbon'} onPress={() => navigate({to: '/oprasional/casbon'})} icon={<Flask />} name={'Casbon'} /> */}
                            </div>
                        </li>
                        <li>
                            <div className="text-xs mb-2">Operasional</div>
                            <div className="space-y-0">
                                <NavButton active={location.pathname.includes('/oprasional/oprasional')} to={'/oprasional/oprasional'} onPress={() => navigate({to: '/oprasional/oprasional'})} icon={<Circles5Random />} icon={<Rocket />} name={'Operasional'} />
                                <NavButton active={location.pathname.includes('/oprasional/casbon')}  to={'/oprasional/casbon'} onPress={() => navigate({to: '/oprasional/casbon'})} icon={<Flask />} name={'Casbon'} />
                            </div>
                        </li>
                        <li>
                            <div className="text-xs mb-2">Keuangan</div>
                            <div className="space-y-0">
                                <NavButton active={location.pathname.includes('/keuangan/expense')} to={'/keuangan/expense'} onPress={() => navigate({to: '/keuangan/expense'})} icon={<Layers3Diagonal />} name={'Expense'} />
                                <NavButton active={location.pathname.includes('/invoice/invoice')} to={'/invoice/invoice'} onPress={() => navigate({to: '/invoice/invoice'})} icon={<CircleDollar />} name={'Invoice Delivery'} />
                            </div>
                        </li>
                        
                        {/* <li className="text-gray-400">
                            <div className="text-xs mb-2">Master Data</div>
                            <div className="space-y-0">
                                <NavButton active={location.pathname.includes('/maintenance0')} onPress={() => navigate({to: '/maintenance'})} icon={<LogoDocker />} name={'Kapal'} />
                                <NavButton active={location.pathname.includes('/maintenance1')} onPress={() => navigate({to: '/maintenance'})} icon={<MapPin />} name={'Pelabuhan'} />
                                <NavButton active={location.pathname.includes('/maintenance2')} onPress={() => navigate({to: '/maintenance'})} icon={<Persons />} name={'Pegawai'} />
                                <NavButton active={location.pathname.includes('/maintenance3')} onPress={() => navigate({to: '/maintenance'})} icon={<Megaphone />} name={'Pekerjaan'} />
                                <NavButton active={location.pathname.includes('/maintenance4')} onPress={() => navigate({to: '/maintenance'})} icon={<Mug />} name={'Jenis Pekerjaan'} />
                            </div>
                        </li> */}
                        <li className="text-xs mb-2">
                            <div className="text-xs mb-2">User</div>
                            <div className="space-y-0">
                                <NavButton active={location.pathname.includes('/profile')} to={'/profile'} onPress={() => navigate({to: '/profile'})} icon={<PersonMagnifier />} name={'Profile'} />
                            </div>
                        </li>
                        <li className="text-gray-400">
                            <div className="text-xs mb-2">Settings</div>
                            <div className="space-y-1">
                                <NavButton active={location.pathname.includes('/maintenance5')} onPress={() => navigate({to: '/maintenance'})} icon={<LogoDocker />} name={'Approval'} />
                            </div>
                        </li>
                    </ul>
                </div>
                <div className="p-4">
                    <div className="flex items-center">
                        <div className="flex-1 flex items-center gap-2">
                            <Avatar size='sm'>
                                <Avatar.Image src='https://img.heroui.chat/image/avatar?w=400&h=400&u=4' />
                            </Avatar>
                            <div className="flex flex-col">
                                {/* <div className="">Account</div> */}
                                <Label>{user.full_name}</Label>
                                <Description>{user.pegawai?.jabatan || '-'}</Description>
                            </div>
                        </div>
                        <Button onPress={logout} variant="danger" isIconOnly>
                            <ArrowRightFromSquare className="white" />
                        </Button>
                    </div>
                </div>
            </Surface>
        </div>
    )
}

export default AssideBar