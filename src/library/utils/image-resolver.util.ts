export function resolveBackgroundImage(data: any): string | null {
    const baseURL = 'https://image.tmdb.org/t/p/original';

    let randomStillPath = null;
    if (Array.isArray(data.stills) && data.stills.length > 0) {
        const randomStill = Math.floor(Math.random() * data.stills.length);
        randomStillPath = data.stills[randomStill]?.file_path;
    }

    const relativePath =
        randomStillPath ||
        data.still_path ||
        data.profile_path ||
        data.backdrop_path ||
        data.details?.backdrop_path ||
        data.poster_path ||
        data.banner;

    if (!relativePath) return null;
    return relativePath.startsWith('http') ? relativePath : `${baseURL}${relativePath}`;;
}