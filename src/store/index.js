import Vue from 'vue';
import Vuex from 'vuex';

import GlobalStore from './modules/GlobalStore/GlobalStore';
import AuthenticationStore from './modules/Authentication/AuthenticanStore';
import SessionsStore from './modules/SecurityAndAccess/SessionsStore';
import LdapStore from './modules/SecurityAndAccess/LdapStore';
import UserManagementStore from './modules/SecurityAndAccess/UserManagementStore';
import CertificatesStore from './modules/SecurityAndAccess/CertificatesStore';
import FirmwareStore from './modules/Operations/FirmwareStore';
import BootSettingsStore from './modules/Operations/BootSettingsStore';
import ControlStore from './modules/Operations/ControlStore';
import PowerControlStore from './modules/ResourceManagement/PowerControlStore';
import PowerPolicyStore from './modules/Settings/PowerPolicyStore';
import NetworkStore from './modules/Settings/NetworkStore';
import RemoteLogsStore from './modules/Settings/RemoteLogsStore';
import RemoteEmailLogsStore from './modules/Settings/RemoteEmailLogsStore';
import RemoteSNMPLogsStore from './modules/Settings/RemoteSNMPLogsStore';
import SnmpStore from './modules/Settings/SnmpStore';
import EventLogStore from './modules/Logs/EventLogStore';
import SensorsStore from './modules/HardwareStatus/SensorsStore';
import ServerLedStore from './modules/HardwareStatus/ServerLedStore';
import SystemStore from './modules/HardwareStatus/SystemStore';
import PowerSupplyStore from './modules/HardwareStatus/PowerSupplyStore';
import MemoryStore from './modules/HardwareStatus/MemoryStore';
import FanStore from './modules/HardwareStatus/FanStore';
import ChassisStore from './modules/HardwareStatus/ChassisStore';
import BmcStore from './modules/HardwareStatus/BmcStore';
import ProcessorStore from './modules/HardwareStatus/ProcessorStore';
import AssemblyStore from './modules/HardwareStatus/AssemblyStore';
import PostCodeLogsStore from './modules/Logs/PostCodeLogsStore';
import PoliciesStore from './modules/SecurityAndAccess/PoliciesStore';
import FactoryResetStore from './modules/Operations/FactoryResetStore';
import KvmConsoleStore from './modules/Operations/KvmConsoleStore';
import StartRequestStore_1 from './modules/StartRequests/StartRequests_1';
import StartRequestStore_2 from './modules/StartRequests/StartRequests_2';
import StartRequestStore_3 from './modules/StartRequests/StartRequests_3';
import StartRequestStore_4 from './modules/StartRequests/StartRequests_4';
import StartRequestGlobal from './modules/StartRequests/startRequestGlobal';
import PaginationRequests from './modules/StartRequests/PaginationRequests';
import LazyLoading from './modules/StartRequests/LazyLoading';
import PciStore from './modules/HardwareStatus/PciStore';
import PciStore_v2 from './modules/HardwareStatus/PciStore.v2';
import RaidControllerStore from './modules/Operations/RaidControllerStore';
import StorageDisks from './modules/HardwareStatus/StorageDisks';

// import WebSocketPlugin from './plugins/WebSocketPlugin';
import DateTimeStore from './modules/Settings/DateTimeStore';
import VirtualMediaStore from './modules/Operations/VirtualMediaStore';

Vue.use(Vuex);

export default new Vuex.Store({
  state: {},
  mutations: {},
  actions: {},
  modules: {
    global: GlobalStore,
    authentication: AuthenticationStore,
    sessions: SessionsStore,
    dateTime: DateTimeStore,
    ldap: LdapStore,
    userManagement: UserManagementStore,
    firmware: FirmwareStore,
    serverBootSettings: BootSettingsStore,
    controls: ControlStore,
    powerControl: PowerControlStore,
    powerPolicy: PowerPolicyStore,
    powerSupply: PowerSupplyStore,
    network: NetworkStore,
    remoteLogs: RemoteLogsStore,
    snmp: SnmpStore,
    remoteEmailLogs: RemoteEmailLogsStore,
    remoteSNMPLogs: RemoteSNMPLogsStore,
    eventLog: EventLogStore,
    sensors: SensorsStore,
    serverLed: ServerLedStore,
    certificates: CertificatesStore,
    system: SystemStore,
    memory: MemoryStore,
    fan: FanStore,
    chassis: ChassisStore,
    bmc: BmcStore,
    processors: ProcessorStore,
    assemblies: AssemblyStore,
    postCodeLogs: PostCodeLogsStore,
    virtualMedia: VirtualMediaStore,
    policies: PoliciesStore,
    factoryReset: FactoryResetStore,
    kvmConsole: KvmConsoleStore,
    requestStore_1: StartRequestStore_1,
    requestStore_2: StartRequestStore_2,
    requestStore_3: StartRequestStore_3,
    requestStore_4: StartRequestStore_4,
    paginationRequests: PaginationRequests,
    startRequestGlobal: StartRequestGlobal,
    pci: PciStore,
    pci_v2: PciStore_v2,
    lazyLoading: LazyLoading,
    raidController: RaidControllerStore,
    storageDisks: StorageDisks,
  },
  // plugins: [WebSocketPlugin],
});
