
interface IMap {
    url: string;
    title: string;
    height: string;
    width: string;
}

export default function Map({url, title, height, width}: IMap){

    return(
        <div className="mt-24 w-full h-[500px] transition-all duration-700 border-y border-stone-200">
            <iframe
            src={url}
            width={width}
            height={height}
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title={title}
            />
        </div>
    )
}