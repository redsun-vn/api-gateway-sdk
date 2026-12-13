import { tags } from 'typia';
import { CMSBaseResponse, SEOBase } from '../common.type';
import { ICMSCategory, ICMSTag } from './cms.icategory';
import { IWebsite } from './iwebsite';
export declare namespace ICMSPost {
    interface ICreateReq extends SEOBase {
        title: string;
        description?: string | null;
        content?: string | null;
        attachment_id?: (number & tags.Type<'uint64'>) | null;
        category_ids?: number[] | string[] | null;
        tag_ids?: number[] | string[] | null;
        slug?: string;
        website_ids?: string[] | null;
        isIndex?: boolean;
        isPublished?: boolean;
        isFeatured?: boolean;
        isNew?: boolean;
        isPopular?: boolean;
        isTrending?: boolean;
        featuredOrder?: (number & tags.Type<'int32'>) | null;
        newOrder?: (number & tags.Type<'int32'>) | null;
        popularOrder?: (number & tags.Type<'int32'>) | null;
        trendingOrder?: (number & tags.Type<'int32'>) | null;
    }
    interface ICreate extends ICreateReq {
        shop_id?: (number & tags.Type<'uint64'>) | null;
        author_id?: number & tags.Type<'uint64'>;
        updated_by_id?: number & tags.Type<'uint64'>;
    }
    interface IUpdateReq extends Partial<ICreateReq> {
    }
    interface IUpdate extends IUpdateReq {
        id: string;
        updated_by_id?: number & tags.Type<'uint64'>;
    }
    type HighlightFlag = 'featured' | 'new' | 'popular' | 'trending';
    interface IHighlightOrderReq {
        flag: HighlightFlag;
        post_ids: (string & tags.Format<'uuid'>)[];
    }
    interface IHighlightOrder extends IHighlightOrderReq {
        shop_id: number;
    }
    interface IHighlightOrderRes {
        changed: number;
    }
    interface IResponse extends CMSBaseResponse {
        short_id?: string | null;
        isFeatured?: boolean;
        isNew?: boolean;
        isPopular?: boolean;
        isTrending?: boolean;
        featuredOrder?: number | null;
        newOrder?: number | null;
        popularOrder?: number | null;
        trendingOrder?: number | null;
        categories?: ICMSCategory.IResponse[] | null;
        tags?: ICMSTag.IResponse[] | null;
        websites?: IWebsite.IResponse[] | null;
    }
}
