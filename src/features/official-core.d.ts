export declare const OFFICIAL_CORE_INFO: Readonly<{
    packageName: string;
    version: string;
    upstream: string;
    upstreamPath: string;
    engine: string;
    license: string;
}>;
export declare const OFFICIAL_CORE_FEATURES: readonly string[];
export declare function loadOfficialCore(options?: {
    importer?: (specifier: string) => Promise<any>;
}): Promise<any>;
export declare function getOfficialCoreStatus(): {
    packageName: string;
    version: string;
    upstream: string;
    upstreamPath: string;
    engine: string;
    license: string;
    features: string[];
    loaded: boolean;
    simdActive: boolean | null;
};
export interface OfficialCoreAdapter {
    core: any;
    info: typeof OFFICIAL_CORE_INFO;
    features: readonly string[];
    has(name: string): boolean;
    get(name: string): any;
    require(name: string): any;
    capabilities(): string[];
    status(): ReturnType<typeof getOfficialCoreStatus> & { capabilities: string[] };
}
export declare function createOfficialCoreAdapter(core: any): OfficialCoreAdapter;
export declare function attachOfficialCore(sock: any, options?: {
    core?: any;
    importer?: (specifier: string) => Promise<any>;
}): Promise<OfficialCoreAdapter>;
