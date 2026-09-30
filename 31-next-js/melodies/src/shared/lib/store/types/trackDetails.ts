import { IArtists, IAttachment, IImages, ITags, IUser } from "./common";

export interface ITrackDetails {
    data: IDataTrackDetails
}

export interface IDataTrackDetails {
    id: string;
    type: string;
    attributes: IAttributesTrackDetails;
    isPublished: boolean;
    publishedAt: string;
    currentUserReaction: number;
}

export interface IAttributesTrackDetails {
    title: string;
    lyrics: string;
    releaseDate: string;
    addedAt: string;
    updatedAt: string;
    duration: number;
    likesCount: number;
    attachments: IAttachment[];
    images: IImages
    tags: ITags[];
    artists: IArtists[];
    user: IUser;
}

// interface ITrack {
//     data: {
//         id: "string",
//         type: "tracks",
//         attributes: {
//             title: "string",
//             lyrics: "string",
//             releaseDate: "2026-06-18T15:45:49.113Z",
//             addedAt: "2026-06-18T15:45:49.113Z",
//             updatedAt: "2026-06-18T15:45:49.113Z",
//             duration: 0,
//             likesCount: 0,
//             attachments: [
//                 {
//                     id: "string",
//                     addedAt: "2026-06-18T15:45:49.113Z",
//                     updatedAt: "2026-06-18T15:45:49.113Z",
//                     version: 0,
//                     url: "https://cdn.example.com/uploads/track123/cover.jpg",
//                     contentType: "image/jpeg",
//                     originalName: "cover.jpg",
//                     fileSize: 34872
//                 }
//             ],
//             images: {
//                 main: [
//                     {
//                         type: "original",
//                         width: 0,
//                         height: 0,
//                         fileSize: 0,
//                         url: "string"
//                     }
//                 ]
//             },
//             tags: [
//                 {
//                     id: "string",
//                     name: "string"
//                 }
//             ],
//             artists: [
//                 {
//                     id: "string",
//                     name: "string"
//                 }
//             ],
//             user: {
//                 id: "string",
//                 name: "string"
//             },
//             isPublished: true,
//             publishedAt: "2026-06-18T15:45:49.113Z",
//             currentUserReaction: 0
//         }
//     }
// }