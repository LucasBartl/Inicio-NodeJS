export function parseRoutePath(path) {
    const routeParamsRegex =  /:([a-zA-Z]+)/g;
    const params = path.replaceAll(routeParamsRegex,"(?<$1>[a-zA-Z0-9_]+)");

    const pathRegex = new RegExp(`^${params}(?<query>\\?(.*))?$`);

    return pathRegex


}
//tickets/:id?status=closed
