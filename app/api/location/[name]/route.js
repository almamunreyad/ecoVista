import { getLocationByName } from "../location-util";


export async function GET(request, { params }) {
    const { name } = await params;   // 👈 unwrap the Promise
    const locationData = getLocationByName(name);

    return Response.json(locationData);
}