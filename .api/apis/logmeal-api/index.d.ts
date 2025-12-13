import type * as types from './types';
import type { ConfigOptions, FetchResponse } from 'api/dist/core';
import Oas from 'oas';
import APICore from 'api/dist/core';
declare class SDK {
    spec: Oas;
    core: APICore;
    constructor();
    /**
     * Optionally configure various options that the SDK allows.
     *
     * @param config Object of supported SDK options and toggles.
     * @param config.timeout Override the default `fetch` request timeout of 30 seconds. This number
     * should be represented in milliseconds.
     */
    config(config: ConfigOptions): void;
    /**
     * If the API you're using requires authentication you can supply the required credentials
     * through this method and the library will magically determine how they should be used
     * within your API request.
     *
     * With the exception of OpenID and MutualTLS, it supports all forms of authentication
     * supported by the OpenAPI specification.
     *
     * @example <caption>HTTP Basic auth</caption>
     * sdk.auth('username', 'password');
     *
     * @example <caption>Bearer tokens (HTTP or OAuth 2)</caption>
     * sdk.auth('myBearerToken');
     *
     * @example <caption>API Keys</caption>
     * sdk.auth('myApiKey');
     *
     * @see {@link https://spec.openapis.org/oas/v3.0.3#fixed-fields-22}
     * @see {@link https://spec.openapis.org/oas/v3.1.0#fixed-fields-22}
     * @param values Your auth credentials for the API; can specify up to two strings or numbers.
     */
    auth(...values: string[] | number[]): this;
    /**
     * If the API you're using offers alternate server URLs, and server variables, you can tell
     * the SDK which one to use with this method. To use it you can supply either one of the
     * server URLs that are contained within the OpenAPI definition (along with any server
     * variables), or you can pass it a fully qualified URL to use (that may or may not exist
     * within the OpenAPI definition).
     *
     * @example <caption>Server URL with server variables</caption>
     * sdk.server('https://{region}.api.example.com/{basePath}', {
     *   name: 'eu',
     *   basePath: 'v14',
     * });
     *
     * @example <caption>Fully qualified server URL</caption>
     * sdk.server('https://eu.api.example.com/v14');
     *
     * @param url Server URL
     * @param variables An object of variables to replace into the server URL.
     */
    server(url: string, variables?: {}): void;
    /**
     * Summary of limitations:
     *
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     * <span style='color:orange; font-size: 1.2em; font-weight: bold;'>(D)</span>
     * <strong>Limited amount of daily calls per user.</strong>
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * Use this endpoint to retrieve the current limitations of your LogMeal Plan.
     *
     * @summary ⚫ Get information about your current account limitations.
     */
    getV2InfoLimitations(): Promise<FetchResponse<200, types.GetV2InfoLimitationsResponse200>>;
    /**
     * Returns the list of services available by the requesting user's APICompany. The services
     * returned depend on the LogMeal Plan the company is subscribed.
     *
     * @summary ⚫🔴🔵 Get list of accessible services (endpoints).
     */
    getV2InfoServices(): Promise<FetchResponse<200, types.GetV2InfoServicesResponse200>>;
    /**
     * This endpoint returns information about the nutritional indicators available in our API.
     * The response contains an object for each nutrient, with the <strong>nutritional
     * code</strong> as a key.
     *
     * &nbsp;
     *
     * Most of our endpoints that provide responses containing information about nutritional
     * indicators will use this nutritional code as a reference.
     *
     * &nbsp;
     *
     * It will also return custom nutritional indicators. Only if they have been defined.
     *
     * @summary ⚫🔴🔵 Get information about the available nutritional indicators.
     */
    getV2InfoNutrients(): Promise<FetchResponse<200, types.GetV2InfoNutrientsResponse200>>;
    /**
     * Endpoint that returns a JSON containing the languages that can be associated to each of
     * the APIUsers.
     * By using the language parameters, all image recognition predictions and any other
     * information returned to the APIUser will be translated into that language.
     *
     * &nbsp;
     *
     * Each language will always be identified by a 3 character ISO 639-2/T code, which
     * corresponds to the key of the JSON provided by this endpoint.
     *
     * @summary ⚫🔴🔵 Returns the available languages to be assigned to APIUsers.
     * @throws FetchError<400, types.GetV2InfoLanguagesResponse400> Bad request
     */
    getV2InfoLanguages(): Promise<FetchResponse<200, types.GetV2InfoLanguagesResponse200>>;
    /**
     * Endpoint that returns a JSON containing the list of requests performed by an APIUser. If
     * no APIUser is specified, then the usage for all available APIUsers will be retrieved
     * instead.
     *
     * @summary ⚫🔴 Get API usage info.
     * @throws FetchError<404, types.GetV2InfoUsagesResponse404> Not found
     */
    getV2InfoUsages(metadata: types.GetV2InfoUsagesMetadataParam): Promise<FetchResponse<200, types.GetV2InfoUsagesResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint returns a list containing the versions of the recognition models that are
     * currently active. The versions provided are sorted, meaning that the first one is the
     * most recent and the last one is the least recent.
     *
     * &nbsp;
     *
     * You can fix the version in our recognition endpoints in order to always receive the same
     * list of classes, although <b>WE RECOMMEND NOT FIXING THE VERSION</b> in order to obtain
     * the best results possible as we update our models.
     *
     * @summary ⚫🔴 Retrieves the list of active Models/Algorithms versions. ⏱
     */
    getV2VersionActivemodels(): Promise<FetchResponse<200, types.GetV2VersionActivemodelsResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * This endpoint returns a list containing the API versions that are currently active.
     *
     * Changing the version of an endpoint could change its inputs/outputs. Using the most
     * recent API version is always recommended, as the latest
     * versions will provide more and better functionalities.
     *
     * @summary ⚫🔴 Retrieves the list of active API versions. ⏱
     */
    getV2VersionActiveapis(): Promise<FetchResponse<200, types.GetV2VersionActiveapisResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint returns a list of the available models with their available versions.
     *
     * @summary ⚫🔴 Retrieves all available models grouped by version. ⏱
     */
    getV2VersionAllmodels(): Promise<FetchResponse<200, types.GetV2VersionAllmodelsResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     * &nbsp;
     * This endpoint returns the available list of dish names separated by types ('food',
     * 'drinks', 'ingredients', 'sauces', 'combo' [i.e. combination dish] and 'custom
     * recipes'). Each dish object contains an id, name, portion size, and optional cooking
     * measures.
     *
     * @summary ⚫🔴🔵 Retrieves all dishes or products detectable by the image recognition algorithms. ⏱
     */
    getV2DatasetDishes(metadata?: types.GetV2DatasetDishesMetadataParam): Promise<FetchResponse<200, types.GetV2DatasetDishesResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     * &nbsp;
     * This endpoint returns the available list of dish names separated by types ('food',
     * 'drinks', 'ingredients', 'sauces', 'combo' [i.e. combination dish] and 'custom
     * recipes'). Each dish object contains an id, name, portion size, and optional cooking
     * measures.
     *
     * @summary ⚫🔴🔵 Retrieves all dishes or products detectable by the image recognition algorithms. ⏱
     */
    getV2DatasetDishesModel_version(metadata: types.GetV2DatasetDishesModelVersionMetadataParam): Promise<FetchResponse<200, types.GetV2DatasetDishesModelVersionResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint results a list of all the available food groups (also named food
     * families). See /v2/image/recognition endpoints for more information.
     *
     * @summary ⚫🔴🔵 Retrieve the complete list of available food groups ⏱
     */
    getV2DatasetFoodgroups(): Promise<FetchResponse<200, types.GetV2DatasetFoodgroupsResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * This endpoint returns a complete list of the ingredients that could appear in our
     * recipes. Take into account that to obtain recipe information
     * from image predictions, you must have access to the Nutritional Information.
     *
     * @summary ⚫🔴🔵 Retrieve the complete list of ingredients that could appear in the recipes. ⏱
     */
    getV2DatasetIngredients(metadata?: types.GetV2DatasetIngredientsMetadataParam): Promise<FetchResponse<200, types.GetV2DatasetIngredientsResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * Given a dish class_id, this endpoint returns the food groups associated to it.
     * Deprecated name '/foodGroupFromDish'.
     *
     * @summary ⚫🔴🔵 Get the list of food groups more commonly associated to a manually-specified dish
     * id. ⏱
     * @throws FetchError<400, types.PostV2DatasetFoodgroupsfromdishResponse400> Invalid syntax
     */
    postV2DatasetFoodgroupsfromdish(body: types.PostV2DatasetFoodgroupsfromdishBodyParam, metadata?: types.PostV2DatasetFoodgroupsfromdishMetadataParam): Promise<FetchResponse<200, types.PostV2DatasetFoodgroupsfromdishResponse200>>;
    /**
     * Create a new APIUser which will have access to our API, an APIUser should only be
     * assigned to a unique user.
     *
     * &nbsp;
     *
     * Each APIUser will have a token assigned to it which can be used in our endpoints,
     * granting access to the services.
     *
     * &nbsp;
     *
     * Any call that is made by each of your APIUsers will be taken into consideration based on
     * your current LogMeal Plan.
     * Also, each APIUser counts towards the device limit so you won't be able to create one if
     * your current LogMeal Plan's limit is reached.
     *
     * &nbsp;
     *
     * **IMPORTANT:** we recommend taking a look at the `modifyUserProfileInfo` endpoints,
     * which allow customizing the user profile and thus, get personalization capabilities
     * along any of the endpoints in the LogMeal API.
     *
     * @summary ⚫ Sign Up new APIUser
     * @throws FetchError<400, types.PostV2UsersSignupResponse400> Bad request
     */
    postV2UsersSignup(body: types.PostV2UsersSignupBodyParam): Promise<FetchResponse<201, types.PostV2UsersSignupResponse201>>;
    /**
     * This endpoint returns a list of the APIUsers that are associated to your APICompany,
     * with some basic information about each APIUser.
     *
     * @summary ⚫ Returns the list of existing APIUsers for a given company
     * @throws FetchError<400, types.GetV2UsersApiusersResponse400> Bad request
     */
    getV2UsersApiusers(): Promise<FetchResponse<200, types.GetV2UsersApiusersResponse200>>;
    /**
     * This endpoint deletes/disables a user from your APICompany.
     *
     * &nbsp;
     *
     * If the APIUser you want to delete has already used our API (has processed images through
     * our endpoints), a soft delete will be applied (the user will be disabled but it's data
     * will be kept for your future analysis through our intake history endpoints).
     *
     * &nbsp;
     *
     * If the APIUser has never used any of our image processing endpoints, the user will be
     * completely removed from our system.
     *
     * @summary ⚫ Deletes an APIUser from your APICompany.
     */
    deleteV2UsersDeleteapiuserUserid(metadata: types.DeleteV2UsersDeleteapiuserUseridMetadataParam): Promise<FetchResponse<200, types.DeleteV2UsersDeleteapiuserUseridResponse200>>;
    /**
     * This endpoint allows you to modify the profile and main attributes of an end-user
     * (APIUser). This information associated to the user can be used for features like
     * improving and customizing the output of the food recognition capabilities, personalizing
     * the nutrition recommendations and nutrition plans, adapting to the user intake patterns,
     * etc.
     *
     * &nbsp;
     *
     * Read the specification of the request body to see the available fields with their
     * descriptions.
     *
     * &nbsp;
     *
     * This endpoint is the same as `/v2/profile/modifyUserProfileInfo` and
     * `/v2/managers/modifyUserProfileInfo`.
     *
     * &nbsp;
     *
     * ### 🌍 Geographic and Language Personalization
     *
     * We highly recommend including the optional fields `country` and `language` in the
     * request body:
     *
     * - **`country`** (ISO 3166‑1 alpha‑2 code, e.g., `US`, `FR`, `JP`):
     *   Providing the country allows LogMeal to geographically refine its food recognition
     * capabilities.
     *   This enables improved detection accuracy for region-specific dishes and eating
     * patterns, leading to better personalization in nutrition analysis.
     *
     * - **`language`** (e.g., `en`, `es`, `fr`):
     *   Setting the preferred language ensures that the names of food items, ingredients,
     * nutrients, and other elements are returned in the specified language, offering a better
     * user experience tailored to each APIUser.
     *
     * Including these parameters increases the contextual accuracy and relevance of all
     * subsequent API responses.
     *
     * &nbsp;
     *
     * ### 🥗 Customizing Recommended Food Group Consumption
     *
     * You can also use this endpoint to **customize the recommended daily or weekly food group
     * portions** for a user by passing the `min_max_food_groups` field.
     * This allows setting personalized minimum and/or maximum portion limits per food group,
     * which will be taken into account during dietary analysis and goal calculations.
     *
     * &nbsp;
     *
     * Important constraints:
     *
     * - If you want to indicate that a food group has **no minimum requirement**, use `null`
     * as the `min` value. You must **not** use `0`, since `0` would imply the user is expected
     * to consume exactly 0 portions, which is incorrect for `min`.
     *
     * - If you want to explicitly restrict a user from consuming a food group, set the `max`
     * value to `0`. This means that any intake of that group will be considered a deviation
     * from the goal.
     *
     * @summary ⚫ Modify a user's profile information.
     * @throws FetchError<400, types.PostV2UsersModifyuserprofileinfoUseridResponse400> Bad request.
     * @throws FetchError<404, types.PostV2UsersModifyuserprofileinfoUseridResponse404> Not found.
     */
    postV2UsersModifyuserprofileinfoUserid(body: types.PostV2UsersModifyuserprofileinfoUseridBodyParam, metadata: types.PostV2UsersModifyuserprofileinfoUseridMetadataParam): Promise<FetchResponse<200, types.PostV2UsersModifyuserprofileinfoUseridResponse200>>;
    /**
     * This endpoint returns the information from the specified APIUser owned by the
     * APICompany.
     *
     * &nbsp;
     *
     * Read the specification of the response body to see the available fields with their
     * descriptions.
     *
     * &nbsp;
     *
     * This endpoint is the same as '/v2/profile/getUserProfileInfo'.
     *
     * @summary ⚫ Get a user's profile information.
     * @throws FetchError<400, types.GetV2UsersGetuserprofileinfoUseridResponse400> Bad request.
     * @throws FetchError<404, types.GetV2UsersGetuserprofileinfoUseridResponse404> Not found.
     */
    getV2UsersGetuserprofileinfoUserid(metadata: types.GetV2UsersGetuserprofileinfoUseridMetadataParam): Promise<FetchResponse<200, types.GetV2UsersGetuserprofileinfoUseridResponse200>>;
    /**
     * By changing the state of the 'enabled' attribute you can grant or prevent a user to gain
     * access to the main intake endpoints. Furthermore, you can preventing them to consume
     * monthly credits or account for the total Monthly Active Users (MAUs).
     *
     * &nbsp;
     *
     * Alternatively, you can change the 'enabled' attribute through the 'Users' page after
     * logging in to your account at LogMeal's web page.
     *
     * &nbsp;
     *
     * If an APIUser is DISABLED and tries to make an API call to a privileged endpoint an HTTP
     * error will be received with status code 403 and custom error code 116.
     *
     * &nbsp;
     *
     * You can check the status of the 'enable' attribute calling the endpoint GET
     * '/v2/users/APIUsers'.
     *
     * @summary ⚫ Toggles the 'enabled' attribute for an APIUser.
     * @throws FetchError<400, types.PostV2UsersToggleenabledUseridResponse400> Bad request.
     * @throws FetchError<404, types.PostV2UsersToggleenabledUseridResponse404> Not found.
     */
    postV2UsersToggleenabledUserid(metadata: types.PostV2UsersToggleenabledUseridMetadataParam): Promise<FetchResponse<200, types.PostV2UsersToggleenabledUseridResponse200>>;
    /**
     * **[NOTE] This endpoint is DEPRECATED. We recommend using the endpoint POST
     * /modifyuserProfileInfo instead.**
     *
     * &nbsp;
     *
     * This endpoint allows an APIUser to modify their assigned language, which will modify the
     * language of the responses generated by our endpoints.
     *
     * @summary 🔴 Changes current user language
     * @throws FetchError<400, types.PostV2ProfileChangelanguageResponse400> Bad request
     */
    postV2ProfileChangelanguage(body: types.PostV2ProfileChangelanguageBodyParam): Promise<FetchResponse<200, types.PostV2ProfileChangelanguageResponse200>>;
    /**
     * This endpoint allows you to modify the profile and main attributes of an end-user
     * (APIUser). This information associated to the user can be used for features like
     * improving and customizing the output of the food recognition capabilities, personalizing
     * the nutrition recommendations and nutrition plans, adapting to the user intake patterns,
     * etc.
     *
     * &nbsp;
     *
     * Read the specification of the request body to see the available fields with their
     * descriptions.
     *
     * &nbsp;
     *
     * This endpoint is the same as `/v2/managers/modifyUserProfileInfo` and
     * `/v2/users/modifyUserProfileInfo`.
     *
     * &nbsp;
     *
     * ### 🌍 Geographic and Language Personalization
     *
     * We highly recommend including the optional fields `country` and `language` in the
     * request body:
     *
     * - **`country`** (ISO 3166‑1 alpha‑2 code, e.g., `US`, `FR`, `JP`):
     *   Providing the country allows LogMeal to geographically refine its food recognition
     * capabilities.
     *   This enables improved detection accuracy for region-specific dishes and eating
     * patterns, leading to better personalization in nutrition analysis.
     *
     * - **`language`** (e.g., `en`, `es`, `fr`):
     *   Setting the preferred language ensures that the names of food items, ingredients,
     * nutrients, and other elements are returned in the specified language, offering a better
     * user experience tailored to each APIUser.
     *
     * Including these parameters increases the contextual accuracy and relevance of all
     * subsequent API responses.
     *
     * &nbsp;
     *
     * ### 🥗 Customizing Recommended Food Group Consumption
     *
     * You can also use this endpoint to **customize the recommended daily or weekly food group
     * portions** for a user by passing the `min_max_food_groups` field.
     * This allows setting personalized minimum and/or maximum portion limits per food group,
     * which will be taken into account during dietary analysis and goal calculations.
     *
     * &nbsp;
     *
     * Important constraints:
     *
     * - If you want to indicate that a food group has **no minimum requirement**, use `null`
     * as the `min` value. You must **not** use `0`, since `0` would imply the user is expected
     * to consume exactly 0 portions, which is incorrect for `min`.
     *
     * - If you want to explicitly restrict a user from consuming a food group, set the `max`
     * value to `0`. This means that any intake of that group will be considered a deviation
     * from the goal.
     *
     * @summary 🔴 Modify the profile information.
     * @throws FetchError<400, types.PostV2ProfileModifyuserprofileinfoResponse400> Bad request.
     */
    postV2ProfileModifyuserprofileinfo(body: types.PostV2ProfileModifyuserprofileinfoBodyParam): Promise<FetchResponse<200, types.PostV2ProfileModifyuserprofileinfoResponse200>>;
    /**
     * This endpoint returns the information from the APIUser performing the request.
     *
     * &nbsp;
     *
     * Read the specification of the response body to see the available fields with their
     * descriptions.
     *
     * &nbsp;
     *
     * This endpoint is the same as '/v2/users/getUserProfileInfo'.
     *
     * @summary 🔴 Get the user's profile information.
     * @throws FetchError<400, types.GetV2ProfileGetuserprofileinfoResponse400> Bad request.
     */
    getV2ProfileGetuserprofileinfo(): Promise<FetchResponse<200, types.GetV2ProfileGetuserprofileinfoResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     *
     * <span style='color:orange; font-size: 1.2em; font-weight: bold;'>(D)</span>
     * <strong>Limited amount of daily calls per user.</strong>
     *
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * Given an image, it segments and detects each food item or food region appearing on it.
     * Then the most probable dishes are recognized for each of the regions separately. These
     * dishes come with their names, the corresponding ids and the associated probabilities
     * (confidence).
     *
     * &nbsp;
     *
     * Note that the segmentation_results, which contain the bounding boxes and segments
     * detected, might not be directly applicable to the uploaded
     * image size. The segmentation pixel values are scaled depending on the
     * 'processed_image_size' values provided
     * for each of the images (the images might be sometimes resized depending on the needs of
     * the food recognition
     * algorithms used).
     *
     *
     * &nbsp;
     *
     * **Geographic Personalization**: we recommend setting the `country` parameter associated
     * to the end-user (APIUser) before applying any food recognition/segmentation call. See
     * any `/modifyUserProfileInfo` endpoint for additional details.
     *
     * &nbsp;
     *
     *
     * If you have a LogMeal Recommend plan or higher we recommend using the
     * /segmentation/complete/quantity endpoint, instead. It provides the same information in
     * the current endpoint and furthermore it automatically estimates the food quantity
     * present on the picture.
     *
     * @summary 🔴 Multiple Food Dishes Segmentation ⏱⭐ Detects every food item on the image and
     * recognises it.
     * @throws FetchError<400, types.PostV2ImageSegmentationCompleteResponse400> Bad request. Invalid Image/File, problems saving sent image
     */
    postV2ImageSegmentationComplete(body: types.PostV2ImageSegmentationCompleteBodyParam, metadata?: types.PostV2ImageSegmentationCompleteMetadataParam): Promise<FetchResponse<200, types.PostV2ImageSegmentationCompleteResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     *
     * <span style='color:orange; font-size: 1.2em; font-weight: bold;'>(D)</span>
     * <strong>Limited amount of daily calls per user.</strong>
     *
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * Given an image, it segments and detects each food item or food region appearing on it.
     * Then the most probable dishes are recognized for each of the regions separately. These
     * dishes come with their names, the corresponding ids and the associated probabilities
     * (confidence).
     *
     * &nbsp;
     *
     * Note that the segmentation_results, which contain the bounding boxes and segments
     * detected, might not be directly applicable to the uploaded
     * image size. The segmentation pixel values are scaled depending on the
     * 'processed_image_size' values provided
     * for each of the images (the images might be sometimes resized depending on the needs of
     * the food recognition
     * algorithms used).
     *
     *
     * &nbsp;
     *
     * **Geographic Personalization**: we recommend setting the `country` parameter associated
     * to the end-user (APIUser) before applying any food recognition/segmentation call. See
     * any `/modifyUserProfileInfo` endpoint for additional details.
     *
     * &nbsp;
     *
     *
     * If you have a LogMeal Recommend plan or higher we recommend using the
     * /segmentation/complete/quantity endpoint, instead. It provides the same information in
     * the current endpoint and furthermore it automatically estimates the food quantity
     * present on the picture.
     *
     * @summary 🔴 Multiple Food Dishes Segmentation ⏱⭐ Detects every food item on the image and
     * recognises it.
     * @throws FetchError<400, types.PostV2ImageSegmentationCompleteModelVersionResponse400> Bad request. Invalid Image/File, problems saving sent image
     */
    postV2ImageSegmentationCompleteModel_version(body: types.PostV2ImageSegmentationCompleteModelVersionBodyParam, metadata: types.PostV2ImageSegmentationCompleteModelVersionMetadataParam): Promise<FetchResponse<200, types.PostV2ImageSegmentationCompleteModelVersionResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     *
     * <span style='color:orange; font-size: 1.2em; font-weight: bold;'>(D)</span>
     * <strong>Limited amount of daily calls per user.</strong>
     *
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * **Note:** <span style='color:red; font-size: 1.2em; font-weight: bold;'>(M)</span> will
     * only take effect if a recognition process is triggered by choosing a food type
     * recognition that was not previously applied on the same image.
     *
     *
     * &nbsp;
     *
     * Depending on the detected food type, specific recognition algorithms are applied. This
     * endpoint allows to
     * correct the provided food type (if wrong) and thus, apply a new food recognition.
     *
     * This correction is intended to be performed by the end user when receiving the result.
     *
     * @summary 🔴 Food recognition only on a manually-specified food type ⏱⭐
     * @throws FetchError<400, types.PostV2ImageConfirmTypeResponse400> Bad request.
     */
    postV2ImageConfirmType(body: types.PostV2ImageConfirmTypeBodyParam, metadata?: types.PostV2ImageConfirmTypeMetadataParam): Promise<FetchResponse<200, types.PostV2ImageConfirmTypeResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     *
     * <span style='color:orange; font-size: 1.2em; font-weight: bold;'>(D)</span>
     * <strong>Limited amount of daily calls per user.</strong>
     *
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * **Note:** <span style='color:red; font-size: 1.2em; font-weight: bold;'>(M)</span> will
     * only take effect if a recognition process is triggered by choosing a food type
     * recognition that was not previously applied on the same image.
     *
     *
     * &nbsp;
     *
     * Depending on the detected food type, specific recognition algorithms are applied. This
     * endpoint allows to
     * correct the provided food type (if wrong) and thus, apply a new food recognition.
     *
     * This correction is intended to be performed by the end user when receiving the result.
     *
     * @summary 🔴 Food recognition only on a manually-specified food type ⏱⭐
     * @throws FetchError<400, types.PostV2ImageConfirmTypeModelVersionResponse400> Bad request.
     */
    postV2ImageConfirmTypeModel_version(body: types.PostV2ImageConfirmTypeModelVersionBodyParam, metadata: types.PostV2ImageConfirmTypeModelVersionMetadataParam): Promise<FetchResponse<200, types.PostV2ImageConfirmTypeModelVersionResponse200>>;
    /**
     * With this endpoint, the user has the option to confirm which of the predicted food
     * groups in the image are the correct ones. Please see endpoint
     * '/v2/image/segmentation/complete' for more information on food groups predictions.
     *
     * The user can provide a list of food groups for all the dishes present in the image.
     * These food groups must be from the logmeal database. The complete list of available food
     * groups can be obtained by calling the endpoint '/v2/dataset/foodGroups'.
     *
     * &nbsp;
     *
     * @summary 🔴 Confirm food group after applying image recognition.
     * @throws FetchError<400, types.PostV2ImageConfirmFoodGroupResponse400> Bad request.
     */
    postV2ImageConfirmFood_group(body: types.PostV2ImageConfirmFoodGroupBodyParam, metadata?: types.PostV2ImageConfirmFoodGroupMetadataParam): Promise<FetchResponse<200, types.PostV2ImageConfirmFoodGroupResponse200>>;
    /**
     * With this endpoint, the user has the option to confirm which of the predicted food
     * groups in the image are the correct ones. Please see endpoint
     * '/v2/image/segmentation/complete' for more information on food groups predictions.
     *
     * The user can provide a list of food groups for all the dishes present in the image.
     * These food groups must be from the logmeal database. The complete list of available food
     * groups can be obtained by calling the endpoint '/v2/dataset/foodGroups'.
     *
     * &nbsp;
     *
     * @summary 🔴 Confirm food group after applying image recognition.
     * @throws FetchError<400, types.PostV2ImageConfirmFoodGroupModelVersionResponse400> Bad request.
     */
    postV2ImageConfirmFood_groupModel_version(body: types.PostV2ImageConfirmFoodGroupModelVersionBodyParam, metadata: types.PostV2ImageConfirmFoodGroupModelVersionMetadataParam): Promise<FetchResponse<200, types.PostV2ImageConfirmFoodGroupModelVersionResponse200>>;
    /**
     * When using our recognition endpoints the most probable classes are returned concerning
     * dish, drinks, sauces or ingredients (depending on the type).
     *
     * &nbsp;
     *
     * With this endpoint, the user has the option to confirm which one of the returned food
     * classes is the correct one.
     *
     *
     * &nbsp;
     *
     *
     * By default, the source is set to 'logmeal' and an ID corresponding to an existent dish
     * is expected. The 'source' can also take the value 'other' for specifying a free-text
     * feedback for any dish that is not included in LogMeal's API.
     * Do note that if you confirm a dish with a free-text feedback (source 'other') it won't
     * be taken into consideration
     * when doing any calculation that is based on the dish (e.g. generating ingredients or
     * nutritional information).
     *
     *
     * &nbsp;
     *
     *
     * If a food segmentation endpoint has been used then you have to provide a food item
     * identifier for each of the confirmed dishes. This implies adding the extra parameter
     * 'food_item_position'.
     * This parameter consists of a list of elements, one per each confirmed dish, and it must
     * include an integer identifying the segmented region it corresponds to (see
     * 'food_item_position' in returned json for /segmentation endpoints).
     * If you desire to confirm a dish that does not belong to any of the detected regions then
     * a string has to be provided that will act as an unique identifier for that extra
     * confirmed dish.
     *
     *
     * &nbsp;
     *
     *
     * **Important notes about dish IDs:**
     * - If the image is a **default API intake**, the dish IDs you can confirm must belong to
     * LogMeal’s global dataset.
     * You can check the full list of available dishes in the endpoint `/dataset/dishes`.
     * - If the image is a **kiosk/tray intake**, then the dish IDs must match the dishes
     * actually offered that day and shift in the restaurant.
     * These valid dish IDs can be retrieved from the endpoint `/kiosk/external/dishes`.
     *
     * &nbsp;
     *
     * To know if an image is of type *kiosk*, you can check the endpoints `[GET] /intake` or
     * `/getIntakesList`.
     * If the field `is_kiosk_image` is `true`, then you must use the kiosk dish IDs instead of
     * the global dataset.
     *
     * &nbsp;
     *
     * **Example payload**
     *
     * Suppose an image has already detected dishes with IDs `2284`, `2270`, and `2290`.
     * If you want to confirm those three and also add a new dish with ID `2267`, you need to
     * send *all* the confirmed IDs and their positions, plus the new one:
     *
     * ```json
     * {
     *   "imageId": 1982196,
     *   "confirmedClass": [ 2284, 2270, 2299, 2267 ],
     *   "source": [ "logmeal", "logmeal", "logmeal", "logmeal" ],
     *   "food_item_position": [ 1, 2, 3, 4 ]
     * }
     * ```
     *
     * Each list must include both the existing confirmed dishes and any new ones you are
     * adding.
     *
     * @summary 🔴 Confirm dish name after applying image recognition.
     * @throws FetchError<400, types.PostV2ImageConfirmDishResponse400> Bad request.
     */
    postV2ImageConfirmDish(body: types.PostV2ImageConfirmDishBodyParam, metadata?: types.PostV2ImageConfirmDishMetadataParam): Promise<FetchResponse<200, types.PostV2ImageConfirmDishResponse200>>;
    /**
     * When using our recognition endpoints the most probable classes are returned concerning
     * dish, drinks, sauces or ingredients (depending on the type).
     *
     * &nbsp;
     *
     * With this endpoint, the user has the option to confirm which one of the returned food
     * classes is the correct one.
     *
     *
     * &nbsp;
     *
     *
     * By default, the source is set to 'logmeal' and an ID corresponding to an existent dish
     * is expected. The 'source' can also take the value 'other' for specifying a free-text
     * feedback for any dish that is not included in LogMeal's API.
     * Do note that if you confirm a dish with a free-text feedback (source 'other') it won't
     * be taken into consideration
     * when doing any calculation that is based on the dish (e.g. generating ingredients or
     * nutritional information).
     *
     *
     * &nbsp;
     *
     *
     * If a food segmentation endpoint has been used then you have to provide a food item
     * identifier for each of the confirmed dishes. This implies adding the extra parameter
     * 'food_item_position'.
     * This parameter consists of a list of elements, one per each confirmed dish, and it must
     * include an integer identifying the segmented region it corresponds to (see
     * 'food_item_position' in returned json for /segmentation endpoints).
     * If you desire to confirm a dish that does not belong to any of the detected regions then
     * a string has to be provided that will act as an unique identifier for that extra
     * confirmed dish.
     *
     *
     * &nbsp;
     *
     *
     * **Important notes about dish IDs:**
     * - If the image is a **default API intake**, the dish IDs you can confirm must belong to
     * LogMeal’s global dataset.
     * You can check the full list of available dishes in the endpoint `/dataset/dishes`.
     * - If the image is a **kiosk/tray intake**, then the dish IDs must match the dishes
     * actually offered that day and shift in the restaurant.
     * These valid dish IDs can be retrieved from the endpoint `/kiosk/external/dishes`.
     *
     * &nbsp;
     *
     * To know if an image is of type *kiosk*, you can check the endpoints `[GET] /intake` or
     * `/getIntakesList`.
     * If the field `is_kiosk_image` is `true`, then you must use the kiosk dish IDs instead of
     * the global dataset.
     *
     * &nbsp;
     *
     * **Example payload**
     *
     * Suppose an image has already detected dishes with IDs `2284`, `2270`, and `2290`.
     * If you want to confirm those three and also add a new dish with ID `2267`, you need to
     * send *all* the confirmed IDs and their positions, plus the new one:
     *
     * ```json
     * {
     *   "imageId": 1982196,
     *   "confirmedClass": [ 2284, 2270, 2299, 2267 ],
     *   "source": [ "logmeal", "logmeal", "logmeal", "logmeal" ],
     *   "food_item_position": [ 1, 2, 3, 4 ]
     * }
     * ```
     *
     * Each list must include both the existing confirmed dishes and any new ones you are
     * adding.
     *
     * @summary 🔴 Confirm dish name after applying image recognition.
     * @throws FetchError<400, types.PostV2ImageConfirmDishModelVersionResponse400> Bad request.
     */
    postV2ImageConfirmDishModel_version(body: types.PostV2ImageConfirmDishModelVersionBodyParam, metadata: types.PostV2ImageConfirmDishModelVersionMetadataParam): Promise<FetchResponse<200, types.PostV2ImageConfirmDishModelVersionResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * Returns the list of most likely ingredients (recipe-like) to be present on the
     * recognized or confirmed food dish (see /confirm/dish).
     * Make sure you first confirm the correct food items with the /confirm/dish endpoint
     * before calling this. Otherwise,
     * the top 1 predictions for each of the detected food item positions will be considered
     * the correct ones and will
     * be returned in this endpoint.
     *
     *
     * &nbsp;
     *
     *
     * All the information provided is scaled to the standard/average portion for a single
     * person. If the endpoint /confirm/quantity
     * has been used, then all ingredient quantities will be rescaled according to the confirm
     * food quantity per item.
     *
     *
     * &nbsp;
     *
     *
     * Note that, in all the cases, the ‘weight’ attribute associated to each ingredient is
     * specified in grams or
     * milliliters.
     *
     * @summary 🔴 Identifies the ingredients on the image. ⏱
     * @throws FetchError<400, types.PostV2NutritionRecipeIngredientsResponse400> Bad request.
     */
    postV2NutritionRecipeIngredients(body: types.PostV2NutritionRecipeIngredientsBodyParam, metadata?: types.PostV2NutritionRecipeIngredientsMetadataParam): Promise<FetchResponse<200, types.PostV2NutritionRecipeIngredientsResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * Returns the list of most likely ingredients (recipe-like) to be present on the
     * recognized or confirmed food dish (see /confirm/dish).
     * Make sure you first confirm the correct food items with the /confirm/dish endpoint
     * before calling this. Otherwise,
     * the top 1 predictions for each of the detected food item positions will be considered
     * the correct ones and will
     * be returned in this endpoint.
     *
     *
     * &nbsp;
     *
     *
     * All the information provided is scaled to the standard/average portion for a single
     * person. If the endpoint /confirm/quantity
     * has been used, then all ingredient quantities will be rescaled according to the confirm
     * food quantity per item.
     *
     *
     * &nbsp;
     *
     *
     * Note that, in all the cases, the ‘weight’ attribute associated to each ingredient is
     * specified in grams or
     * milliliters.
     *
     * @summary 🔴 Identifies the ingredients on the image. ⏱
     * @throws FetchError<400, types.PostV2NutritionRecipeIngredientsModelVersionResponse400> Bad request.
     */
    postV2NutritionRecipeIngredientsModel_version(body: types.PostV2NutritionRecipeIngredientsModelVersionBodyParam, metadata: types.PostV2NutritionRecipeIngredientsModelVersionMetadataParam): Promise<FetchResponse<200, types.PostV2NutritionRecipeIngredientsModelVersionResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * This endpoint provides all the nutritional information of the provided imageId or
     * class_id. Make sure you first
     * confirm the correct food items with the /confirm/dish endpoint before calling this.
     * Otherwise, the top 1 predictions
     * for each of the detected food item positions will be considered the correct ones and
     * will be returned in this endpoint.
     *
     * &nbsp;
     *
     * If a food segmentation has been applied on the image (see /segmentation endpoints), then
     * an extra attribute
     * named 'nutritional_info_per_item' will be returned in the response. This contains the
     * detailed nutritional
     * information for each of the food segments/regions that have been detected or confirmed
     * on the image.
     *
     * &nbsp;
     *
     * Some extra information related to the daily intake reference is also provided, which
     * serves as a fast and simple way to
     * compare the nutritional information of the intake with what is the global average intake
     * expected from people (note that these are just approximations).
     *
     * The way the 'dailyIntakeReference' levels are generated is the following:
     *   - LOW - If the intake represents less than 20% of the daily reference value
     *   - MEDIUM - If the intake represents more than 20% and less than 35% of the daily
     * reference value
     *   - HIGH - If the intake represents equal or more than 35% of the daily reference value
     *   - NONE - If the reference value could not be calculated or the nutritional indicator
     * has the levels disabled.
     *
     *
     * &nbsp;
     *
     *
     * Unless an automated quantity recognition is done on the image or the /confirm/quantity
     * endpoint has been used, all the information provided is scaled to the standard/average
     * portion for a single person.
     *
     *
     * &nbsp;
     *
     *
     * Be aware that not all the entries of this response will contain nutritional information.
     * If the images have not been confirmed or don't have any prediction on a dish level, the
     * nutritional information won't be generated. If the element from the intake list has the
     * flag 'hasNutritionalInfo' set to False, 'nutritional_info' won't be present in the
     * object. Also, confirmed dishes that are not in the 'logmeal' database won't contribute
     * to the nutritional information. They will still be returned in the 'foodNames' field,
     * and will be represented with a null value in the 'ids' field.
     *
     * @summary 🔴🔵 Identifies the nutritional information for the dishes on the image. ⏱
     */
    postV2NutritionRecipeNutritionalinfo(body?: types.PostV2NutritionRecipeNutritionalinfoBodyParam, metadata?: types.PostV2NutritionRecipeNutritionalinfoMetadataParam): Promise<FetchResponse<200, types.PostV2NutritionRecipeNutritionalinfoResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * This endpoint provides all the nutritional information of the provided imageId or
     * class_id. Make sure you first
     * confirm the correct food items with the /confirm/dish endpoint before calling this.
     * Otherwise, the top 1 predictions
     * for each of the detected food item positions will be considered the correct ones and
     * will be returned in this endpoint.
     *
     * &nbsp;
     *
     * If a food segmentation has been applied on the image (see /segmentation endpoints), then
     * an extra attribute
     * named 'nutritional_info_per_item' will be returned in the response. This contains the
     * detailed nutritional
     * information for each of the food segments/regions that have been detected or confirmed
     * on the image.
     *
     * &nbsp;
     *
     * Some extra information related to the daily intake reference is also provided, which
     * serves as a fast and simple way to
     * compare the nutritional information of the intake with what is the global average intake
     * expected from people (note that these are just approximations).
     *
     * The way the 'dailyIntakeReference' levels are generated is the following:
     *   - LOW - If the intake represents less than 20% of the daily reference value
     *   - MEDIUM - If the intake represents more than 20% and less than 35% of the daily
     * reference value
     *   - HIGH - If the intake represents equal or more than 35% of the daily reference value
     *   - NONE - If the reference value could not be calculated or the nutritional indicator
     * has the levels disabled.
     *
     *
     * &nbsp;
     *
     *
     * Unless an automated quantity recognition is done on the image or the /confirm/quantity
     * endpoint has been used, all the information provided is scaled to the standard/average
     * portion for a single person.
     *
     *
     * &nbsp;
     *
     *
     * Be aware that not all the entries of this response will contain nutritional information.
     * If the images have not been confirmed or don't have any prediction on a dish level, the
     * nutritional information won't be generated. If the element from the intake list has the
     * flag 'hasNutritionalInfo' set to False, 'nutritional_info' won't be present in the
     * object. Also, confirmed dishes that are not in the 'logmeal' database won't contribute
     * to the nutritional information. They will still be returned in the 'foodNames' field,
     * and will be represented with a null value in the 'ids' field.
     *
     * @summary 🔴🔵 Identifies the nutritional information for the dishes on the image. ⏱
     */
    postV2NutritionRecipeNutritionalinfoModel_version(body: types.PostV2NutritionRecipeNutritionalinfoModelVersionBodyParam, metadata: types.PostV2NutritionRecipeNutritionalinfoModelVersionMetadataParam): Promise<FetchResponse<200, types.PostV2NutritionRecipeNutritionalinfoModelVersionResponse200>>;
    postV2NutritionRecipeNutritionalinfoModel_version(metadata: types.PostV2NutritionRecipeNutritionalinfoModelVersionMetadataParam): Promise<FetchResponse<200, types.PostV2NutritionRecipeNutritionalinfoModelVersionResponse200>>;
    /**
     * This endpoint receives a list of ingredients and automatically computes the overall
     * nutritional information
     * for the recipe based on their combined nutritional values.
     *
     * &nbsp;
     *
     * Each ingredient must be specified with either:
     * - `ingredientId`: the internal ID of the ingredient within the LogMeal system, or
     * - `ingredientName`: a custom ingredient name (used only if the ID is not available)
     *
     * And must include:
     * - `ingredientAmount`: the quantity (in grams) of the ingredient.
     *
     * &nbsp;
     *
     * The system aggregates the nutritional contributions of all ingredients and returns a
     * list
     * of computed nutritional indicators (such as calories, proteins, sugars, etc.), including
     * the indicator code and total quantity.
     *
     * @summary 🔴🔵 Computes the nutritional information of a recipe from a list of ingredients.
     * @throws FetchError<400, types.PostV2NutritionRecipeComputeNutrientsResponse400> Bad request.
     */
    postV2NutritionRecipeCompute_nutrients(body: types.PostV2NutritionRecipeComputeNutrientsBodyParam): Promise<FetchResponse<200, types.PostV2NutritionRecipeComputeNutrientsResponse200>>;
    /**
     * With this endpoint, the user has the option to modify the ingredients list for each food
     * item in the image.
     *
     * Ingredients should be confirmed by ID (ingredientId), a list of valid ingredient IDs can
     * be retrieved by calling /dataset/ingredients). If instead a name is provided
     * (ingredientName), the ingredient will be considered a free-text ingredient that does not
     * exist in the database and thus, no nutritional information will be retrieved for it.
     * The user must make sure to pass either the ingredientId or the ingredientName, but never
     * both.
     * Optionally the amount (weight) can be specified. If the amount of the ingredient isn't
     * provided we'll use the average serving size for that specific ingredient.
     * If confirmed by Name the weight is mandatory since the system does not know what
     * ingredient is it
     *
     * Also, the preferred measurement system and specific measure for each ingredient can be
     * specified with a LogMeal Monitor plan or higher.
     *
     * This endpoint can only be used for images that have a **segmentation** prediction.
     *
     * @summary 🔴🔵 Confirm ingredients and their quantities.
     * @throws FetchError<400, types.PostV2NutritionConfirmIngredientsResponse400> Bad request.
     */
    postV2NutritionConfirmIngredients(body: types.PostV2NutritionConfirmIngredientsBodyParam): Promise<FetchResponse<200, types.PostV2NutritionConfirmIngredientsResponse200>>;
    /**
     * Given an imageId you can specify the quantity consumed by the user (in grams). After
     * specifying the quantity, the output of the endpoints /nutrition/recipe/ingredients and
     * /nutrition/recipe/nutritionalInfo will be recalculated accordingly.\
     * If food segmentation was applied to the image, quantities for each food item should be
     * specified in an object structure. The object's key is the identifier for the segment
     * (food_item_position) and the value its new quantity. You can confirm quantity for as
     * many food items as you want in a single call to the endpoint.\
     * In the case food recognition was applied to the image, quantity can only be specified
     * for all food in the  image at once by providing an integer with the total weight of all
     * predicted or confirmed items.\
     * You can also specify the quantity of sugar, salt and oil consumed by the user. If the
     * user does not use salt in any of their recipes for example, modifying this will be
     * considered when retrieving the nutritional information of the image (requires a LogMeal
     * Plan Measures endpoints).\
     * **Note**: Sugar modulation is only applied to dishes we consider to often include added
     * sugars.\
     * Also, the preferred measurement system and specific measure for each food item can be
     * specified with a LogMeal Monitor plan or higher.
     * If none of the optional parameters is provided, no changes will be applied.
     *
     * @summary 🔴🔵 Confirms food quantity (serving size) for a specific image id.
     * @throws FetchError<400, types.PostV2NutritionConfirmQuantityResponse400> Bad request.
     */
    postV2NutritionConfirmQuantity(body: types.PostV2NutritionConfirmQuantityBodyParam): Promise<FetchResponse<200, types.PostV2NutritionConfirmQuantityResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * Returns a daily intake recommendation for calories and the main macronutrients. The
     * recommendations are based on the user's profile information. If any user profile
     * information is missing, the results will be based on the average worldwide. If the user
     * has nutritional goals created, they will be returned with the recommendation. Check the
     * documentation on '/v2/daily_nutritional_goal' for more information.
     *
     * &nbsp;
     *
     * It also returns two ranges. range and warning_range. range is where the ideal intake is,
     * ok range. warning_range is where there is still room for improvement, fairly ok range.
     * If the nutrient range only has a minimum value, above the minimum, ok range. All the
     * values below the warning_range will be considered bad. If the nutrient range only has a
     * maximum value, under the maximum, ok range. All the values above the warning_range will
     * be considered bad. If the nutrient has minimum and maximum values, between them, ok
     * range. All the values under the lower warning_range and values above the bigger
     * warning_range will be considered bad.
     *
     * &nbsp;
     *
     * If the company has a Monitor or higher plan, they will also get recommendation values
     * for the rest of available nutrients. Just like in
     * /v2/daily_nutritional_goal/autocompute, some nutrients do not give out and automatic
     * calculation. They will be in the response as null. See
     * /v2/daily_nutritional_goal/autocompute's documentation for more information.
     *
     * &nbsp;
     *
     * If the user does not have a 'sex' assigned or has one which is not 'male' nor 'female'
     * an average between these two will be used for all the calculations.
     *
     * &nbsp;
     *
     * Note that the output of this endpoint is based on a personalized but automated
     * recommendation based on the <a
     * href='https://en.wikipedia.org/wiki/Harris%E2%80%93Benedict_equation'
     * target='_blank'>Harris-Benedict formula</a>. A professional dietitian should be
     * consulted by the customer in order to assure it fits the user's needs. Once the
     * recommended values have been computed based on the user profile information they will
     * not be re-adjusted automatically unless you specifically call the endpoint
     * /v2/daily_nutritional_goal/autocompute.
     *
     * @summary 🔴 Get a recommendation about the daily macronutrient intake based on the user
     * information. ⏱
     * @throws FetchError<400, types.GetV2NutritionGetrecommendeddailyintakeResponse400> Bad request.
     */
    getV2NutritionGetrecommendeddailyintake(metadata?: types.GetV2NutritionGetrecommendeddailyintakeMetadataParam): Promise<FetchResponse<200, types.GetV2NutritionGetrecommendeddailyintakeResponse200>>;
    /**
     * Retrieve full information for a specific intake (image_id). It will return the same
     * result as /getIntakesList but for a specific image only.
     *
     * &nbsp;
     *
     * See /getIntakesList description in order to better understand the output of this
     * endpoint. The only change present in this endpoint is that instead of the key
     * 'intakes_list' with a list of images' info, the current endpoint returns the key
     * 'intake_info', which contains a single object/dictionary with the intake info.
     *
     * @summary ⚫🔴🔵 Retrieves the full intake information (similar to /getIntakesList).
     * @throws FetchError<403, types.GetV2IntakeImageidResponse403> Forbidden
     * @throws FetchError<404, types.GetV2IntakeImageidResponse404> Not found
     */
    getV2IntakeImageid(metadata: types.GetV2IntakeImageidMetadataParam): Promise<FetchResponse<200, types.GetV2IntakeImageidResponse200>>;
    /**
     * Given an image id, this endpoint allows to remove its existent upload and all the
     * information related to it (nutritional information).
     *
     * @summary ⚫🔴🔵 Deletes an uploaded intake.
     * @throws FetchError<403, types.DeleteV2IntakeImageidResponse403> Forbidden
     * @throws FetchError<404, types.DeleteV2IntakeImageidResponse404> Not found
     */
    deleteV2IntakeImageid(metadata: types.DeleteV2IntakeImageidMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * **[NOTE] This endpoint is DEPRECATED. We recommend using the endpoint POST
     * /intake/manualInput/{userId} instead.**
     *
     * &nbsp;
     *
     * Endpoint callable by APIUser only.
     *
     *
     * &nbsp;
     *
     * Creates a manual intake consisting of a consumed dish or a list of consumed food groups,
     * without using an image-based prediction. This is an alternative to the /recognition
     * endpoints.
     *
     * &nbsp;
     *
     * This endpoint can be used to add an intake without the need of an image nor applying the
     * recognition process.
     *
     * &nbsp;
     *
     * You must provide either the parameter 'class_ids' or the parameter 'food_group_ids', but
     * never both.
     *
     * @summary 🔴 Create a manual intake (without image-based prediction)
     * @throws FetchError<400, types.PostV2IntakeManualinputResponse400> Bad request
     * @throws FetchError<404, types.PostV2IntakeManualinputResponse404> Not found
     */
    postV2IntakeManualinput(body: types.PostV2IntakeManualinputBodyParam): Promise<FetchResponse<200, types.PostV2IntakeManualinputResponse200>>;
    /**
     * **[NOTE] This endpoint is DEPRECATED. We recommend using the endpoint POST
     * /intake/manualInput/bulkAssign instead.**
     *
     * &nbsp;
     *
     * Endpoint callable by APIUserManager only.
     *
     * &nbsp;
     *
     * Creates a manual intake consisting of a consumed dish or a list of consumed food groups,
     * without using an image-based prediction. This is an alternative to the /recognition
     * endpoints. This endpoint can be used to add an intake without the need of an image nor
     * applying the recognition process. The manual intake can be assigned simultaneously to
     * multiple APIUsers.
     *
     * &nbsp;
     *
     * You must provide either the parameter 'class_ids' or the parameter 'food_group_ids', but
     * never both.
     *
     * @summary 🔵 Create a manual intake (without image-based prediction) and assign it to a set of
     * specific APIUsers.
     * @throws FetchError<400, types.PostV2IntakeManualinputAssignResponse400> Bad request
     * @throws FetchError<404, types.PostV2IntakeManualinputAssignResponse404> Not found
     */
    postV2IntakeManualinputAssign(body: types.PostV2IntakeManualinputAssignBodyParam): Promise<FetchResponse<200, types.PostV2IntakeManualinputAssignResponse200>>;
    /**
     * Creates an intake for the specified APIUser without using an image-based prediction.
     * This is an alternative to the recognition endpoints.\
     * Multiple dishes can be specified in the intake, with only a valid **id** for the dish
     * being necessary (A list of valid classes can be
     * obtained by calling /dataset/dishes).\
     * Optionally, **quantity**, **levels** and **ingredients** can be specified for each dish
     * in the intake. If provided, these parameters will be applied
     * in the following order:
     * 1. **Ingredients**: Use the given list of ingredients for the dish's recipe instead of
     * using the default recipe for the dish id.
     * 2. **Levels**: Scale the level of salt, sugar and oil in dishes. The weights for
     * ingredients specified in the ingredients field may be altered if you include this
     * parameter.
     * 3. **Quantity:** If provided the ingredients quantities will be scaled proportionally so
     * that they sum up to add the given quantity.
     *
     * @summary 🔴🔵 Create a manual intake (without image-based prediction).
     * @throws FetchError<400, types.PostV2IntakeManualinputUseridResponse400> BAD REQUEST
     * @throws FetchError<401, types.PostV2IntakeManualinputUseridResponse401> UNAUTHORIZED
     * @throws FetchError<403, types.PostV2IntakeManualinputUseridResponse403> FORBIDDEN
     * @throws FetchError<404, types.PostV2IntakeManualinputUseridResponse404> NOT FOUND
     */
    postV2IntakeManualinputUserid(body: types.PostV2IntakeManualinputUseridBodyParam, metadata: types.PostV2IntakeManualinputUseridMetadataParam): Promise<FetchResponse<200, types.PostV2IntakeManualinputUseridResponse200>>;
    /**
     * Used by APIManagers to assign intakes to their APIUsers in bulk.
     *
     * @summary 🔵 Create manual intakes in bulk (without image-based prediction).
     * @throws FetchError<400, types.PostV2IntakeManualinputBulkassignResponse400> BAD REQUEST
     * @throws FetchError<401, types.PostV2IntakeManualinputBulkassignResponse401> UNAUTHORIZED
     * @throws FetchError<403, types.PostV2IntakeManualinputBulkassignResponse403> FORBIDDEN
     * @throws FetchError<404, types.PostV2IntakeManualinputBulkassignResponse404> NOT FOUND
     */
    postV2IntakeManualinputBulkassign(body: types.PostV2IntakeManualinputBulkassignBodyParam): Promise<FetchResponse<200, types.PostV2IntakeManualinputBulkassignResponse200>>;
    /**
     * Modify the nutritional information indicators of a previously uploaded intake (image).
     * The changes will take  place on the /history/getIntakesList endpoint or any other
     * endpoint that retrieves the nutritional  information for an image.
     * &nbsp;
     * A different format has to be provided for the submitted nutritional information
     * depending on whether the image has a prediction of type food recognition or of type food
     * segmentation.
     * - In case the image at hand has a **prediction of type segmentation**, then you have to
     * provide the  parameter 'nutritional_indicators_per_item' containing an object where keys
     * are food item identifiers and values are lists of nutritional codes and values.
     * - In case the image at hand has a **prediction of type recognition**, then you have to
     * provide the  parameter 'nutritional_indicators' containing a list of nutritional codes
     * and values.
     *
     * Check the provided examples for additional information.
     * &nbsp;
     * Note that if you confirm a new list of dishes for this intake or you apply any
     * ingredient modification,  the nutritional information will be re-calculated based on the
     * new list of dishes or ingredients.
     *
     * @summary 🔴🔵 Modify the nutritional info of an uploaded intake
     * @throws FetchError<400, types.PostV2IntakeModifynutritionalinfoResponse400> Bad request
     * @throws FetchError<403, types.PostV2IntakeModifynutritionalinfoResponse403> Forbidden
     * @throws FetchError<404, types.PostV2IntakeModifynutritionalinfoResponse404> Not found
     */
    postV2IntakeModifynutritionalinfo(body: types.PostV2IntakeModifynutritionalinfoBodyParam): Promise<FetchResponse<200, types.PostV2IntakeModifynutritionalinfoResponse200>>;
    /**
     * Modify the timestamp of a previously uploaded intake (image). By default the images are
     * created with the moment of the request as the timestamp (taking into consideration the
     * user's assigned timezone).
     *
     * &nbsp;
     *
     * This endpoint can be used to move intakes to a moment of your choice, so it can be taken
     * into account properly in the nutritional intake history.
     *
     * &nbsp;
     *
     * **Important limitation:** This feature cannot be used with images that come from a
     * *kiosk*. The reason is that these images are tied to what was served on a specific day
     * and time. Changing their timestamp would create inconsistencies with the meals available
     * at that moment.
     *
     * &nbsp;
     *
     * To know if an image is of type *kiosk*, you can check the endpoints `/getIntakesList` or
     * `[GET] /intakes`. If the image has the flag `is_kiosk_image = true`, its timestamp
     * cannot be modified.
     *
     * @summary ⚫🔴🔵 Modify the timestamp of an uploaded intake
     * @throws FetchError<400, types.PostV2IntakeModifytimestampResponse400> Bad request
     * @throws FetchError<403, types.PostV2IntakeModifytimestampResponse403> Forbidden
     * @throws FetchError<404, types.PostV2IntakeModifytimestampResponse404> Not found
     */
    postV2IntakeModifytimestamp(body: types.PostV2IntakeModifytimestampBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Modify the occasion of a previously uploaded intake (image). By default the images have
     * an occasion assigned based on the moment of the request as the timestamp (taking into
     * consideration the user's assigned timezone and if the user belongs to a company, in this
     * case, if the company has defined occasions).
     *
     * &nbsp;
     *
     * This endpoint can be used to group the intakes for each occasion of the day, so it can
     * be taken into account, for example, for displaying purposes.
     *
     * @summary ⚫🔴🔵 Modify the occasion of an uploaded intake
     * @throws FetchError<400, types.PostV2IntakeModifyoccasionResponse400> Bad request
     * @throws FetchError<403, types.PostV2IntakeModifyoccasionResponse403> Forbidden
     * @throws FetchError<404, types.PostV2IntakeModifyoccasionResponse404> Not found
     */
    postV2IntakeModifyoccasion(body: types.PostV2IntakeModifyoccasionBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * It scans a barcode and creates a new intake for the user.
     *
     * &nbsp;
     *
     * The database has over 3 million products from 150 different countries and its
     * periodically updated based on new products appearing in the market.
     *
     * @summary 🔴 Scans a barcode and creates a new intake for the user ⏱⭐
     */
    postV2IntakeBarcode_scanBarcode_id(metadata: types.PostV2IntakeBarcodeScanBarcodeIdMetadataParam): Promise<FetchResponse<200, types.PostV2IntakeBarcodeScanBarcodeIdResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * It scans a barcode and returns its dish id without creating any new intake for the user.
     * This is useful for introducing manual intakes or confirming new items into a recognized
     * image that contain barcode products, among others.
     *
     * &nbsp;
     *
     * The database has over 3 million products from 150 different countries and its
     * periodically updated based on new products appearing in the market.
     *
     * @summary 🔴 Scans a barcode and returns its dish id ⏱⭐
     */
    postV2Barcode_scanBarcode_id(metadata: types.PostV2BarcodeScanBarcodeIdMetadataParam): Promise<FetchResponse<200, types.PostV2BarcodeScanBarcodeIdResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * Returns the sum of the nutrient intakes, obtained from the images uploaded to our API
     * during the timespan of the day provided. This timespan takes into account the user's
     * timezone, so the results will always contain all the information for the given day based
     * on the user's current timezone (UTC by default).
     *
     * &nbsp;
     *
     * Note that the output of this endpoint is based on approximations obtained from the
     * user's images and should always be supervised by an expert.
     *
     * @summary ⚫🔴🔵 Get the total nutrient intake computed from the images uploaded on a given date
     * (in a span of 24h). ⏱
     */
    getV2HistoryGettotalintakebyday(): Promise<FetchResponse<200, types.GetV2HistoryGettotalintakebydayResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * Returns the sum of the nutrient intakes, obtained from the images uploaded to our API
     * during the timespan of the day provided. This timespan takes into account the user's
     * timezone, so the results will always contain all the information for the given day based
     * on the user's current timezone (UTC by default).
     *
     * &nbsp;
     *
     * Note that the output of this endpoint is based on approximations obtained from the
     * user's images and should always be supervised by an expert.
     *
     * @summary ⚫🔴🔵 Get the total nutrient intake computed from the images uploaded on a given date
     * (in a span of 24h). ⏱
     */
    getV2HistoryGettotalintakebydayDate(metadata: types.GetV2HistoryGettotalintakebydayDateMetadataParam): Promise<FetchResponse<200, types.GetV2HistoryGettotalintakebydayDateResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint provides a history of the user's intakes between two dates based on the
     * content of the images the user has uploaded during that period of time.
     *
     * &nbsp;
     *
     * The response contains a list with information about every single intake uploaded by the
     * user (containing the timestamp, occasion, nutritional information, ingredients list and
     * the URL to the image*), as well as the total intake of the main nutrients obtained from
     * the images (calories, carbohydrates, fat and protein). All elements in the intakes list
     * are sorted from older to newer.
     *
     * &nbsp;
     *
     * If a food segmentation has been applied on one of the images (see /segmentation
     * endpoints), then three extra attributes will be returned in the response. The attribute
     * 'nutritional_info_per_item', which contains the detailed nutritional information for
     * each of the food segments/regions that have been detected or confirmed on the image;
     * 'recipe_per_item', which contains the list of ingredients for each segment/region
     * detected; and 'segmentation_data', which contains the list of food segments/regions that
     * have been detected automatically on the image. Note that the segmentation_data might not
     * be directly applicable to the uploaded image size. The segmentation pixel values are
     * scaled depending on the 'processed_image_size' values provided for each of the images
     * (the images might be sometimes resized depending on the needs of the food recognition
     * algorithms used).
     *
     * &nbsp;
     *
     * <strong>Additional Notes for Kiosk Images:</strong><br> When the field 'is_kiosk_image'
     * is <strong>True</strong>, an additional field named 'annotation_data' may be present.
     * This field includes user-corrected bounding boxes (bboxes) for each detected food item,
     * replacing the automatically generated ones provided inside 'segmentation_data'. These
     * manually validated coordinates should be considered as the reference for segmentation
     * and nutritional calculations, as they represent verified information with higher
     * accuracy. The presence of 'annotation_data' indicates that the image has been manually
     * annotated within the Kiosk environment.
     *
     * &nbsp;
     *
     * Be aware that not all the entries of this response will contain nutritional information
     * and ingredients list. If the images have not been confirmed or don't have any prediction
     * on a dish level, the nutritional information won't be generated. If the element from the
     * intake list has the flag 'hasNutritionalInfo' set to False, 'nutritional_info' won't be
     * present in the object. Also, confirmed dishes that are not in the 'logmeal' database
     * won't contribute to the nutritional information. They will still be returned in the
     * 'foodNames' field, and will be represented with a null value in the 'ids' field.
     *
     * &nbsp;
     *
     * If Food Waste Detection services are included in your LogMeal Subscription, an extra
     * field named 'food_waste' will be included for each of the intakes or images returned by
     * this endpoint. If there is currently no waste image assigned to a specific intake, then
     * the field 'food_waste' will take the value None/null. Otherwise, the full information
     * included for each intake will be also provided for the corresponding food waste image.
     * The 'food_waste' contains an additional attribute named 'matches_mapping_pre_to_waste',
     * which provides a mapping between the preconsumption image 'food_item_position's to the
     * waste image original 'food_item_position's predictions provided inside
     * 'segmentation_data'. This allows to reference the predicted items positions in the
     * image. If some element is mapped to null means that the food item is not present in the
     * waste image, thus it was completely consumed.
     * Furthermore, also if Food Waste Detection services are included in your LogMeal
     * Subscription, an extra field named 'actual_intake0 will be included for each of the
     * intakes. This information will be complementary to the 'food_waste' previously described
     * and it will specify the actual food intake by subtracting the initially reported image
     * minus the food waste detected.
     * &nbsp;
     *
     * <span style='font-weight: bold'> Note: </span> for security purposes, the URLs provided
     * to load the images have an expiration time of 1h since their creation. If they get
     * expired you will have to request a new url.
     *
     * @summary ⚫🔴🔵 List all user intakes with their nutritional information and ingredients between
     * two dates. ⏱
     * @throws FetchError<404, types.GetV2HistoryGetintakeslistResponse404> Not found
     */
    getV2HistoryGetintakeslist(metadata: types.GetV2HistoryGetintakeslistMetadataParam): Promise<FetchResponse<200, types.GetV2HistoryGetintakeslistResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint provides a daily summary of a user given a date. It also returns a
     * dictionary named 'translations' which includes the translations into the user-preferred
     * language for all food groups and subgroups included in the summary. For each day it
     * informs of:
     * &nbsp;
     * - Daily calorie distribution: How many calories were eaten throughout the day by
     * occasions. Grams and % of the total.
     * &nbsp;
     * - Daily energy: For calories, carbs, fat and protein the amount reported and recommended
     * amount.
     * &nbsp;
     * - Daily portions: Recommended daily portions for dairy products, grains and tubers,
     * vegetables, fruit, whole grain and water. For each one it returns a variable whether the
     * goal was achieved, the number of eaten portions and the recommended portion range. It
     * also returns a field called contribution_by_category, where we can see how the total
     * eaten portions and quantity of the food group divide in each category belonging to the
     * food group. The total eaten portions are calculated by adding all the eaten portions of
     * the different categories and then rounding up if >= 0.85 (more than 85% of a portion is
     * considered as one) and down if < 0.85. The image ID's that contain the food group in
     * their prediction are included in the field image_ids.
     * &nbsp;
     * - Portion information: Gives extra information about the quantities used to calculate
     * the portions
     *
     * @summary ⚫🔴🔵 Obtain a daily intake summary. ⏱
     * @throws FetchError<404, types.GetV2HistoryGetdailysummaryResponse404> Not found
     */
    getV2HistoryGetdailysummary(metadata: types.GetV2HistoryGetdailysummaryMetadataParam): Promise<FetchResponse<200, types.GetV2HistoryGetdailysummaryResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint provides a weekly summary of a user given a date. Any date can be passed.
     * The information returned will be of the week that day belongs to. It also returns a
     * dictionary named 'translations' which includes the translations into the user-preferred
     * language for all food groups and subgroups included in the summary. For every week it
     * informs of:
     * &nbsp;
     * - Day by day summary: Summary of a specific day (very similar to the response of
     * /v2/history/getDailySummary).
     * &nbsp;
     * - Week: Returns the monday and sunday date of the week the passed date belongs to.
     * &nbsp;
     * - Week averages: For every macronutrient and the energy (carbs, fat, protein and
     * calories) the daily average reported along with the recommended value and the achieved
     * percentage.
     * &nbsp;
     * - Weekly occasion distribution: For every reported occasion it returns the total
     * calories reported along with the percentage they represent of the total week calories.
     * &nbsp;
     * - Weekly portions: Recommended weekly portions for legumes, fish, eggs, nuts, meat and
     * red meat. For each one it returns a variable with a color whether the goal was achieved,
     * the number of eaten portions, quantity and the recommended portion range. Transparent
     * color means there is a minium defined but it has not been achieved. Green means the
     * eaten portions matches the recommendation. Red the rest of cases. It also returns a
     * field called contribution_by_category, where we can see how the total eaten portions and
     * quantity of the food group divide in each category belonging to the food group. The
     * total eaten portions are calculated by adding all the eaten portions of the different
     * categories and then rounding up if >= 0.85 (more than 85% of a portion is considered as
     * one) and down if < 0.85. The image ID's that contain the food group in their prediction
     * are included in the field image_ids.
     * &nbsp;
     * - Portion information: Gives extra information about the quantities used to calculate
     * the portions
     *
     * &nbsp; &nbsp;
     *
     * NOTE: if the user does not consume a minimum amount of calories per day, the intakes
     * information for that date will not be included in the weekly averages computation. The
     * minimum calories value depends on the 'sex' of the user: female = 1000kcal, male =
     * 1200kcal, N/A = 1100kcal.
     *
     * @summary ⚫🔴🔵 Obtain a weekly intake summary. ⏱
     * @throws FetchError<404, types.GetV2HistoryGetweeklysummaryResponse404> Not found
     */
    getV2HistoryGetweeklysummary(metadata: types.GetV2HistoryGetweeklysummaryMetadataParam): Promise<FetchResponse<200, types.GetV2HistoryGetweeklysummaryResponse200>>;
    /**
     * This endpoint provides the number of intakes reported for a user on a given date.
     *
     * &nbsp;
     *
     * Provide either the parameter date if only one date is wanted or provide both date_from
     * and date_to if a range is wanted.
     *
     * @summary ⚫🔴🔵 Returns the number of intakes a given user has on a date or range of dates
     * @throws FetchError<404, types.GetV2HistoryHasintakeResponse404> Not found
     */
    getV2HistoryHasintake(metadata?: types.GetV2HistoryHasintakeMetadataParam): Promise<FetchResponse<200, types.GetV2HistoryHasintakeResponse200>>;
    /**
     * Create an occasion group. Update the company occasions by blocks of occasions (occasion
     * group). Assign a custom name and time range to each of the new occasions.
     *
     * &nbsp;
     *
     * In every block, there must be one default occasion with no time range defined.
     *
     * &nbsp;
     *
     * maps_to_occasion will contain a direct mapping between the default system occasions and
     * the one that is being created. It is necessary in order to give recommendations using
     * the company occasions.
     *
     * &nbsp;
     *
     * Everytime this endpoint is called with a valid occasion group, it gets set as the active
     * group and if there already was an active one it gets set to inactive.
     *
     * @summary ⚫🔵 Create a new occasion group
     * @throws FetchError<400, types.PostV2IntakeCreateoccasiongroupResponse400> Bad request
     */
    postV2IntakeCreateoccasiongroup(body: types.PostV2IntakeCreateoccasiongroupBodyParam): Promise<FetchResponse<200, types.PostV2IntakeCreateoccasiongroupResponse200>>;
    /**
     * Get all the occasion groups for the company in the request. It will return the active
     * and inactive occasion groups and the system's default occasions, containing information
     * about each occasion group and each occasion.
     *
     * A time range can be specified as query parameters (init_time and end_time), and it will
     * only return the occasion groups that fall within the specified time range. This applies
     * only to the inactive occasions. Active occasions will always be included in the
     * response. If no time range is specified, all occasion groups will be returned.
     *
     * If no occasion groups have been defined, it will only return the system's default
     * occasions.
     *
     * @summary ⚫🔵🔴 Get existing occasion groups
     * @throws FetchError<400, types.GetV2IntakeGetoccasiongroupsResponse400> Bad request
     */
    getV2IntakeGetoccasiongroups(metadata?: types.GetV2IntakeGetoccasiongroupsMetadataParam): Promise<FetchResponse<200, types.GetV2IntakeGetoccasiongroupsResponse200>>;
    /**
     * Create an occasion translation for a defined occasion in a given language. Translations
     * will belong to a occasion. If a new occasion group is created the translations will be
     * stored but not active anymore.
     *
     * @summary ⚫🔵 Create a new occasion translation
     * @throws FetchError<400, types.PostV2IntakeCreateoccasiontranslationResponse400> Bad request
     */
    postV2IntakeCreateoccasiontranslation(body: types.PostV2IntakeCreateoccasiontranslationBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * This endpoint provides an informative list of the available nutritional plans along with
     * the required fields
     * for each one.
     *
     * The returned information helps to understand which data is needed to assign a
     * nutritional plan to a client,
     * which is done via the endpoint: `POST /nutritional_plan`.
     *
     * Each plan includes the names and data types that should be included in the creation
     * request,
     * serving as a guide to correctly build that request.
     *
     * @summary ⚫🔴🔵 Get all the available nutritional plans and their required fields.
     */
    getV2Nutritional_planInfo(): Promise<FetchResponse<200, types.GetV2NutritionalPlanInfoResponse200>>;
    /**
     * Returns a list of all nutritional plans associated with the specified user. Each plan
     * contains relevant metadata such as the type of plan, whether it's active, initial
     * weight, associated goals, and more.
     *
     * &nbsp;
     *
     * The response allows clients to track the user’s dietary progress over time, identify
     * which plan is currently active, and understand historical changes in their nutritional
     * approach.
     *
     * @summary 🔴🔵 Retrieve all nutritional plans assigned to a user.
     */
    getV2Nutritional_planUser_id(metadata: types.GetV2NutritionalPlanUserIdMetadataParam): Promise<FetchResponse<200, types.GetV2NutritionalPlanUserIdResponse200>>;
    /**
     * Creates and assigns a new nutritional plan to the specified user.
     *
     *
     * If a nutritional plan already exists for today's date, it will be **deleted and
     * replaced**. If there's an active
     * plan, it will be **deactivated**.
     *
     * ---
     * Requirements
     *
     *
     * - The user profile must contain the following data:
     *   - **Weight**
     *   - **Height**
     *   - **Sex**
     *   - **Lifestyle**
     *
     * - If missing, the request will fail with a detailed error and instructions to update the
     * profile using:
     *   - `/v2/profile/modifyUserProfileInfo` (🔴 APIUSER)
     *   - `/v2/users/modifyUserProfileInfo` (🔵 APIUSERMANAGER)
     *
     *
     * ---
     * **Field Requirements by Plan Type**
     * ---
     *
     * - Type: **BALANCED_DIET**
     *   - Required Fields: **type, user_id**
     * Description: No further parameters are required.
     *
     * ---
     *
     * - Type: **GAIN_MUSCLE**
     *   - Required Fields: **type, user_id, growth_intensity, date**
     * Description: Requires both the muscle growth intensity and the goal date to be
     * specified.
     *
     * ---
     *
     * - Type: **WEIGHT_LOSS**
     *   - Required Fields: **type, user_id, weight_goal, date**
     * Description: Requires a target weight and future date.
     *
     * ---
     *
     * Refer to the __`v2/nutritional_plan/info`__ endpoint to retrieve required fields
     * dynamically based on plan type.
     *
     * @summary 🔴🔵 Assign a new nutritional plan to a user.
     */
    postV2Nutritional_plan(body: types.PostV2NutritionalPlanBodyParam): Promise<FetchResponse<200, types.PostV2NutritionalPlanResponse200>>;
    /**
     * Permanently deletes a nutritional plan based on its unique ID.
     * This action is irreversible and will remove all data associated with the plan.
     * **NOTE**: If the deleted nutrition plan had an associated measure goal, that goal will
     * also be deleted.
     *
     *
     * Make sure the nutritional plan ID provided corresponds to an existing plan assigned to
     * the user.
     *
     * @summary 🔴🔵 Delete a nutritional plan by its ID.
     */
    deleteV2Nutritional_plan(body: types.DeleteV2NutritionalPlanBodyParam): Promise<FetchResponse<200, types.DeleteV2NutritionalPlanResponse200>>;
    /**
     * Simulates a nutritional plan for a user based on their profile data and optional goal
     * parameters.
     *
     * This endpoint returns:
     * - Estimated timeframes to reach a weight goal.
     * - Ideal weight recommendations.
     * - Potential outcomes based on intensity/duration (for muscle gain).
     *
     * Additionally, depending on the parameters provided in the payload,
     * the endpoint may also perform a **nutritional goals simulation**.
     * This simulation calculates the daily caloric and macronutrient targets
     * required to reach the intended outcome, using either the target weight
     * supplied by the user or the weight recommendation generated during the
     * plan simulation, depending on the plan type and the fields provided.
     *
     * ---
     * Requirements
     *
     *
     * - The user profile must contain the following data:
     *   - **Weight**
     *   - **Height**
     *   - **Sex**
     *   - **Lifestyle**
     *
     * - If missing, the request will fail with a detailed error and instructions to update the
     * profile using:
     *   - `/v2/profile/modifyUserProfileInfo` (🔴 APIUSER)
     *   - `/v2/users/modifyUserProfileInfo` (🔵 APIUSERMANAGER)
     *
     * ---
     * **Optional Fields by Plan Type**
     * ---
     *
     * Type: **WEIGHT_LOSS**
     *   - Optional Fields: **weight_goal, date**
     *
     *
     * Description:
     * - _No `weight_goal` or `date` provided_:
     *   - Returns ideal healthy weight range and estimated timeframe to reach it.
     *   - No nutritional simulation will be performed.
     *
     * - _`weight_goal` provided_:
     *   - Returns estimated timeframes to reach the target weight.
     *   - No nutritional simulation will be performed.
     *
     * - _`date` provided_:
     *   - Returns the lowest achievable weight by the given date, based on the maximum healthy
     * caloric deficit.
     *   - Nutritional simulation is performed using the weight recommendation generated in the
     * plan simulation.
     *
     * - _Both `weight_goal` and `date` are provided_:
     *   - No weight-loss plan simulation will be performed, as we already have both the target
     * date and target weight, which is the purpose of the endpoint.
     *   - Nutritional simulation is performed using the target weight provided in the payload.
     *
     *
     * Special Case Handling:
     * - If the user is already at their ideal weight:
     *   - The timeframe fields will return today's date.
     *   - A `"warning"` field will be included to indicate this situation.
     *
     * - If the user is **below** their ideal weight:
     *   - The timeframe fields will return today's date.
     *   - A `"warning"` field will explain that weight loss is not necessary.
     *
     * - If the user has **BMI < 18.5**:
     *   - The timeframe fields will return today's date.
     *   - A `"warning"` field will inform that a weight loss plan is not recommended for
     * underweight individuals.
     *
     * ---
     *
     * Type: **GAIN_MUSCLE**
     *   - Optional Fields: **growth_intensity, date**
     *
     *
     * Description:
     * - _No `growth_intensity` or `date`_:
     *   - Returns suggested presets for intensity and duration.
     *   - No nutritional simulation will be performed.
     *
     * - _Both provided_:
     *   - Returns estimated weight goal, maximum weight gain, and BMI alert if unhealthy.
     *   - Nutritional simulation is performed using the weight recommendation generated in the
     * plan simulation.
     *
     * - _Only `growth_intensity` or `date` is provided_:
     *   - Causes an error because both values are required for internal calculations.
     *
     * ---
     *
     * Type: **BALANCED_DIET**
     *   - Optional Fields: None
     *
     *
     * Description:
     * - _This plan doesn't require any parameters as no further calculations or simulations
     * are needed._
     *   - Returns an object containing only the nutritional goals simulation to maintain the
     * user's current weight.
     *
     * ---
     *
     * @summary 🔴🔵 Simulates a nutritional plan and returns personalized estimations.
     */
    postV2Nutritional_planSimulate(body: types.PostV2NutritionalPlanSimulateBodyParam): Promise<FetchResponse<200, types.PostV2NutritionalPlanSimulateResponse200>>;
    /**
     * Retrieve the previously created intake goals. If this endpoint is called by an APIUser
     * it will return its current daily nutritional goals.
     * If this endpoint is called by an APICompany/APIUserManager an extra parameter with the
     * ID of the user to get the information from is required.
     *
     * @summary ⚫🔴🔵 Get all the existent daily goals from a user.
     * @throws FetchError<404, types.GetV2DailyNutritionalGoalResponse404> Not found
     */
    getV2Daily_nutritional_goal(metadata?: types.GetV2DailyNutritionalGoalMetadataParam): Promise<FetchResponse<200, types.GetV2DailyNutritionalGoalResponse200>>;
    /**
     * Create a daily intake goal for an specific nutritional indicator. The daily nutritional
     * goals a user has will be taken into consideration to generate the intake recommendation
     * (/v2/nutrition/getRecommendedDailyIntake). If a goal for the given nutrient already
     * exists, it will be updated.
     *
     * &nbsp;
     *
     * Note that creating a goal for the daily calorie intake ('ENERC_KCAL') will modify the
     * amount of the recommended main nutrients the user should ingest, but the creation of
     * goals for the main nutrients won't effect the total calories the user should ingest. Be
     * careful when creating goals, make sure the goals match properly the relationship between
     * all the nutritional indicators (e.g. An increment of calorie intake, implies an
     * increment of carbohydrates, fats and protein).
     *
     * &nbsp;
     *
     * A nutritional goal consists on two values that determine the quantity range the users
     * should ingest through their meals.
     *
     * &nbsp;
     *
     * The available indicators with their respective units can be found by using the endpoint
     * '/v2/info/nutrients'.
     *
     * &nbsp;
     *
     * Any custom nutritional indicator defined can also be set as a goal.
     *
     * @summary ⚫🔴🔵 Create a daily goal for a specific nutrient.
     * @throws FetchError<400, types.PostV2DailyNutritionalGoalResponse400> Bad request
     * @throws FetchError<404, types.PostV2DailyNutritionalGoalResponse404> Not found
     */
    postV2Daily_nutritional_goal(body: types.PostV2DailyNutritionalGoalBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Delete a previously created intake goal, for a specific nutrient.
     *
     * @summary ⚫🔴🔵 Delete an existent daily goal for a specific nutrient.
     * @throws FetchError<404, types.DeleteV2DailyNutritionalGoalResponse404> Not found
     */
    deleteV2Daily_nutritional_goal(metadata: types.DeleteV2DailyNutritionalGoalMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Automatically computes and posts a daily intake goal given a list of nutrients and a
     * user. There is an optional force parameter that will not take into consideration if the
     * user had previous goals for the nutrients in the list and will recompute and update
     * them. Otherwise the daily nutritional goals a user has will be taken into consideration
     * and won't be updated. If force is not true only the nutrients in the nutrient list that
     * don't have a goal defined for the user will be calculated.
     *
     * &nbsp;
     *
     * If the nutrient list is empty or it isn't passed all nutrient goals will be recalculated
     * if force is true. Otherwise only the ones missing in the user's goals. If force is not
     * passed it will be false by default.
     *
     * &nbsp;
     *
     * The user profile attributes used for macros calculations (Fat, Protein, Carbs, Energy)
     * are sex, height, weight, birth, and lifestyle. Only sex and age are used for the other
     * nutrients. If the user does not have enough information on its profile, global average
     * values are used for each non-provided user profile attribute.
     *
     * &nbsp;
     *
     * The available indicators with their respective units can be found by using the endpoint
     * '/v2/info/nutrients'.
     *
     * &nbsp;
     *
     * The following nutrients do not give an autocalculation. They will appear as null in the
     * response (manual goal can still be set): F20D5, F22D6, FOLAC, FOLFD, CAFFN, ALC.
     *
     * @summary 🔵⚫ Autocompute a daily goal for a specific list of nutrients.
     * @throws FetchError<400, types.PostV2DailyNutritionalGoalAutocomputeResponse400> Bad request
     * @throws FetchError<404, types.PostV2DailyNutritionalGoalAutocomputeResponse404> Not found
     */
    postV2Daily_nutritional_goalAutocompute(body: types.PostV2DailyNutritionalGoalAutocomputeBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Retrieve the previously created custom nutritional indicators.
     * Get all of them or just the one passed as a parameter.
     *
     * @summary ⚫🔵 Get all the existent custom nutritional indicators.
     * @throws FetchError<404, types.GetV2CustomNutritionalIndicatorResponse404> Not found
     */
    getV2Custom_nutritional_indicator(metadata?: types.GetV2CustomNutritionalIndicatorMetadataParam): Promise<FetchResponse<200, types.GetV2CustomNutritionalIndicatorResponse200>>;
    /**
     * Create a custom nutritional indicator. They will be added to the available indicators
     * and can be used, for example, to set goals or to be present in a custom recipe's
     * nutritional information.
     *
     * &nbsp;
     *
     * The available indicators with their respective units can be found by using the endpoint
     * '/v2/info/nutrients'.
     *
     * @summary ⚫🔵 Create a custom nutritional indicator.
     * @throws FetchError<404, types.PostV2CustomNutritionalIndicatorResponse404> Not found
     */
    postV2Custom_nutritional_indicator(body: types.PostV2CustomNutritionalIndicatorBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Delete a previously created custom nutritional indicator.
     *
     * &nbsp;
     *
     * If there is any nutritional goal defined for that custom indicator it will be deleted
     *
     * @summary ⚫🔵 Delete an existent custom nutritional indicator.
     * @throws FetchError<404, types.DeleteV2CustomNutritionalIndicatorResponse404> Not found
     */
    deleteV2Custom_nutritional_indicator(metadata: types.DeleteV2CustomNutritionalIndicatorMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Patch a previously created custom nutritional indicator.
     *
     * @summary ⚫🔵 Patch an existent custom nutritional indicator.
     * @throws FetchError<404, types.PatchV2CustomNutritionalIndicatorResponse404> Not found
     */
    patchV2Custom_nutritional_indicator(body: types.PatchV2CustomNutritionalIndicatorBodyParam, metadata: types.PatchV2CustomNutritionalIndicatorMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Create a translation for an specific custom nutritional indicator.
     *
     * &nbsp;
     *
     * All the available indicators with their respective units can be found by using the
     * endpoint '/v2/info/nutrients'.
     *
     * &nbsp;
     *
     * The defined translations can be retrieved by using the endpoint 'GET
     * /v2/info/custom_nutritional_indicator'.
     *
     * @summary ⚫🔵 Create a custom nutritional indicator translation.
     * @throws FetchError<404, types.PostV2CustomNutritionalIndicatorTranslationResponse404> Not found
     */
    postV2Custom_nutritional_indicator_translation(body: types.PostV2CustomNutritionalIndicatorTranslationBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Delete a previously created custom nutritional indicator translation.
     *
     * @summary ⚫🔵 Delete an existent custom nutritional indicator translation.
     * @throws FetchError<404, types.DeleteV2CustomNutritionalIndicatorTranslationResponse404> Not found
     */
    deleteV2Custom_nutritional_indicator_translation(body: types.DeleteV2CustomNutritionalIndicatorTranslationBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Patch a previously created custom nutritional indicator translation.
     *
     * @summary ⚫🔵 Patch an existent custom nutritional indicator translation.
     * @throws FetchError<404, types.PatchV2CustomNutritionalIndicatorTranslationResponse404> Not found
     */
    patchV2Custom_nutritional_indicator_translation(body: types.PatchV2CustomNutritionalIndicatorTranslationBodyParam, metadata: types.PatchV2CustomNutritionalIndicatorTranslationMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Allows creating a custom recipe that will only be visible by your company. You can
     * create recipes that will be consumed exclusively by your users. You can provide a
     * default dish name, ingredient_list and nutritional_indicators for each custom recipe.
     * Note that all ingredients and nutrients quantities must be introduced for the standard
     * serving size of the recipe.
     *
     * &nbsp;
     *
     * Furthermore, you can optionally provide a set of translations for your dish to all the
     * available languages (see endpoint /v2/info/languages to know which is the set of valid
     * languages). The users will visualize the translation corresponding to his/her language.
     * If a language's value is set to null, the stored translation for that language will be
     * deleted. **IMPORTANT: note that at least the language 'eng' MUST be provided if you want
     * the recognition algorithms to automatically detect the custom recipes.**
     *
     * &nbsp;
     *
     * To identify an ingredient it can be done in two different ways. Either passing an
     * 'ingredientId' (it must be a valid ingredient id from the LogMeal system) or an
     * 'ingredientName'. When passing a Name, the ingredient, will be present in the recipe and
     * will be usable but it will not have some functionalities since it is not in the system
     * and there is no data associated to it. It could be anything.
     *
     * &nbsp;
     *
     * Refer to GET '/v2/info/nutrients' to see a list of valid nutrient codes. Where you can
     * find the 'indicatorCode' and unit for the 'indicatorAmount' for all the available
     * nutrients. Refer to GET '/v2/dataset/ingredients', it will return all the valid
     * ingredients names and their ids. All values for 'ingredientAmount' must be reported in
     * grams and all values for 'indicatorAmount' must be reported in the indicator-specific
     * unit reported in '/v2/info/nutrients'.
     *
     * &nbsp;
     *
     * If a list of ingredients is provided but not a list of nutrients, the nutritional
     * information will be automatically calculated based on the list of ingredients stored in
     * the system. It's important to note that only ingredients with a valid, existing and
     * associated ID will be considered.
     *
     * &nbsp;
     *
     * Alternatively, it is also possible to provide only the nutritional indicators without
     * specifying any ingredients. In this case, the system will use the provided nutritional
     * data as-is, without performing any automatic calculation or ingredient validation. This
     * option can be useful when the exact composition of the recipe is unknown or when you
     * only need to register the nutritional profile directly.
     *
     * &nbsp;
     *
     * This endpoint has an 'image' parameter in the request body which is in the
     * 'multipart/form-data', and other parameters are in 'application/json'. You can check it
     * from the dropdown from the right corner.
     *
     * @summary 🔵⚫ Create a custom recipe.
     * @throws FetchError<400, types.PostV2CustomRecipeResponse400> Bad request
     */
    postV2Custom_recipe(body: types.PostV2CustomRecipeBodyParam): Promise<FetchResponse<200, types.PostV2CustomRecipeResponse200>>;
    /**
     * This endpoint is used to get all active custom recipes.
     *
     * @summary 🔵⚫🔴 Get some basic information about all the active custom recipes.
     * @throws FetchError<400, types.GetV2CustomRecipeResponse400> Bad request
     */
    getV2Custom_recipe(metadata?: types.GetV2CustomRecipeMetadataParam): Promise<FetchResponse<200, types.GetV2CustomRecipeResponse200>>;
    /**
     * This endpoint is used to get a single custom recipe referred by the provided
     * 'custom_recipe_id' parameter. It returns all the information associated to that specific
     * recipe (dish name, image url, ingredients list, nutritional indicators, etc.).
     *
     * @summary 🔵⚫🔴 Get the complete information for a specific custom recipe.
     * @throws FetchError<400, types.GetV2CustomRecipeCustomRecipeIdResponse400> Bad request
     */
    getV2Custom_recipeCustom_recipe_id(metadata: types.GetV2CustomRecipeCustomRecipeIdMetadataParam): Promise<FetchResponse<200, types.GetV2CustomRecipeCustomRecipeIdResponse200>>;
    /**
     * This endpoint is used to deactivate an existing custom recipe created by APICompany and
     * APIUserManager. This means that all the food intakes attached to this custom recipe will
     * remain untouched but the recipe will not be available anymore for future intake
     * assignments.
     *
     * @summary 🔵⚫ Deactivate an existing custom recipe.
     */
    deleteV2Custom_recipeCustom_recipe_id(metadata: types.DeleteV2CustomRecipeCustomRecipeIdMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * This endpoint is used when the user wants to update the details of a custom recipe
     * referred by the provided 'custom_recipe_id' parameter. The parameters that can be edited
     * are image, dish_name, translations, ingredient_list and nutritional_indicators. If any
     * of the parameters are provided in the request body then it will update the respective
     * recipe with the new values. If a list of ingredients ids provided but not a list of
     * nutrients, the nutritional information will be automatically calculated based on the
     * list of ingredients stored in the system. It's important to note that only ingredients
     * with a valid, existing and associated ID will be considered.
     *
     * &nbsp;
     *
     * For the 'translations' parameter, each language code maps to the translated dish name.
     * You can pass a string value to update or add a translation. If a language's value is set
     * to null, the stored translation for that language will be deleted.
     *
     * &nbsp;
     *
     * Refer to POST '/v2/custom_recipe' in order to understand the required format for each of
     * the optional parameters.
     *
     * &nbsp;
     *
     * This endpoint has an 'image' parameter in the request body which is in the
     * 'multipart/form-data', and other parameters are in 'application/json'. You can check it
     * from the dropdown from the right corner.
     *
     * @summary 🔵⚫ Edit an existing custom recipe.
     */
    patchV2Custom_recipeCustom_recipe_id(body: types.PatchV2CustomRecipeCustomRecipeIdBodyParam, metadata: types.PatchV2CustomRecipeCustomRecipeIdMetadataParam): Promise<FetchResponse<number, unknown>>;
    patchV2Custom_recipeCustom_recipe_id(metadata: types.PatchV2CustomRecipeCustomRecipeIdMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint creates a favorite instance for a user using an existent image id and all
     * confirmed dishes in the image together with their quantities. This way users can store
     * their more preferred dishes and meals as their favorites and use them to introduce food
     * intakes in the future in an easier way. Furthermore, this information will be internally
     * used to better customize the user experience.
     *
     * &nbsp;
     *
     * @summary 🔴 Create a favorite instance for a user. ⏱
     * @throws FetchError<400, types.PostV2FavoritesResponse400> Bad request
     */
    postV2Favorites(body: types.PostV2FavoritesBodyParam): Promise<FetchResponse<200, types.PostV2FavoritesResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint returns all previously created favorites for a user.
     *
     * @summary 🔴 Get all favorites of a user. ⏱
     */
    getV2Favorites(): Promise<FetchResponse<200, types.GetV2FavoritesResponse200>>;
    /**
     * This endpoint deletes a previously created favorite instance for an APIUser.
     *
     * @summary 🔴 Delete an existent favorite of a user.
     * @throws FetchError<404, types.DeleteV2FavoritesResponse404> Not found
     */
    deleteV2Favorites(metadata: types.DeleteV2FavoritesMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * This endpoint can be used to edit the name of a previously created favorite instance for
     * an APIUser.
     *
     * @summary 🔴 Edits the name for an existent favorite of a user.
     */
    patchV2Favorites(body: types.PatchV2FavoritesBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint assigns an existing favorite instance (favorite_id) to either a manual
     * intake or the recognition results for an image uploaded by the user(imageId). This
     * allows reusing all the information stored in the favorite instance without requiring a
     * re-introduction by the user.
     *
     * &nbsp;
     *
     * For more information on manual input, see endpoint '/v2/intake/manualInput'.
     *
     * @summary 🔴 Assign a favorite instance to user intake. ⏱
     */
    postV2FavoritesIntake(metadata: types.PostV2FavoritesIntakeMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Retrieve the previously created body measures.
     *
     * @summary ⚫🔴🔵 Get all the existent body measures from a company.
     */
    getV2Measure(): Promise<FetchResponse<200, types.GetV2MeasureResponse200>>;
    /**
     * Create a body measure for a company.
     *
     * &nbsp;
     *
     * A body measure consists of a name and its unit.
     *
     * &nbsp;
     *
     * The company has a series of measures that are necessary for the correct functioning of
     * the application. If you try to create any of them with the reserved name, an error will
     * be shown to the user along with a list of the reserved measures.
     *
     * @summary ⚫🔵 Create a body measure for a company.
     * @throws FetchError<404, types.PostV2MeasureResponse404> Not found
     */
    postV2Measure(body: types.PostV2MeasureBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Create a body measure for a company.
     *
     * &nbsp;
     *
     * Provide at least one of the two values to update.
     *
     * &nbsp;
     *
     * The company has a series of measures that are necessary for the correct functioning of
     * the application. If an attempt is made to modify any of them with values that are not
     * allowed, an error will be displayed to the user informing them of the fields allowed in
     * this modification. For example 'weight' has two possible units 'kg' or 'lb'.
     *
     * @summary ⚫🔵 Update a body measure for a company.
     * @throws FetchError<404, types.PatchV2MeasureResponse404> Not found
     */
    patchV2Measure(body: types.PatchV2MeasureBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Delete a previously created body measure. **NOTE**: If the deleted goal was associated
     * with a nutrition plan, the plan will also be deleted.
     *
     * &nbsp;
     *
     * The company has a series of measures that are necessary for the correct functioning of
     * the application. If you try to delete any of them, an error will be displayed to the
     * user, preventing the loss of information. For example 'weight'.
     *
     * @summary ⚫🔵 Delete an existent body measure.
     * @throws FetchError<404, types.DeleteV2MeasureResponse404> Not found
     */
    deleteV2Measure(body: types.DeleteV2MeasureBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Retrieve the previously created user body measures.
     *
     * @summary 🔴🔵 Get user body measures values.
     */
    getV2User_measure(metadata?: types.GetV2UserMeasureMetadataParam): Promise<FetchResponse<200, types.GetV2UserMeasureResponse200>>;
    /**
     * Insert a body measure for a user.
     *
     * &nbsp;
     *
     * A user body measure consists of a name for the measure, a value and a date (optional).
     * If the date is not provided the actual date will be used.
     *
     * @summary 🔴🔵 Insert a value for a user measurement.
     * @throws FetchError<404, types.PostV2UserMeasureResponse404> Not found
     */
    postV2User_measure(body: types.PostV2UserMeasureBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Delete a previously created user body measure.
     *
     * &nbsp;
     *
     * If timestamp is not provided all the measures with the passed name will be deleted.
     *
     * @summary 🔴🔵 Delete an existent user body measure.
     * @throws FetchError<404, types.DeleteV2UserMeasureResponse404> Not found
     */
    deleteV2User_measure(body: types.DeleteV2UserMeasureBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Retrieve the previously created user body measure goals.
     *
     * @summary 🔴🔵 Get user body measure goals values.
     */
    getV2User_measure_goal(metadata?: types.GetV2UserMeasureGoalMetadataParam): Promise<FetchResponse<200, types.GetV2UserMeasureGoalResponse200>>;
    /**
     * Insert a body measure for a user.
     *
     * &nbsp;
     *
     * A user body measure goal consists of a name for the measure, a value and a date.
     *
     * @summary 🔴🔵 Insert a value for a user measurement goal.
     * @throws FetchError<404, types.PostV2UserMeasureGoalResponse404> Not found
     */
    postV2User_measure_goal(body: types.PostV2UserMeasureGoalBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Delete a previously created user body measure goal.
     *
     * &nbsp;
     *
     * If timestamp is not provided all the measure goals with the passed name will be deleted.
     *
     * @summary 🔴🔵 Delete an existent user body measure goal.
     * @throws FetchError<404, types.DeleteV2UserMeasureGoalResponse404> Not found
     */
    deleteV2User_measure_goal(body: types.DeleteV2UserMeasureGoalBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * This endpoint returns a complete list of the ingredients that can be used as the user's
     * choice of salt, sugar and oil. When calculating recipe information we'll check if the
     * user has defined any of these reference ingredients and use them instead of any other
     * types of salt, sugar & oil present in the recipe.
     *
     * @summary ⚫🔴🔵 Returns a list of ingredients that can be used as salt, sugar and oil for a dish.
     * @throws FetchError<400, types.GetV2DatasetReferenceingredientsResponse400> Invalid syntax
     */
    getV2DatasetReferenceingredients(metadata?: types.GetV2DatasetReferenceingredientsMetadataParam): Promise<FetchResponse<200, types.GetV2DatasetReferenceingredientsResponse200>>;
    /**
     * This endpoint returns an object populated with useful information for displaying dish
     * weight measures such as the
     * full length and abbreviated name of each measure, and its conversion rate to grams. The
     * conversion rate is
     * specially important as our API requires all weights to be provided to us in grams.
     *
     * All measures returned will be translated into the user-preferred language. Check
     * endpoint '/profile/modifyUserProfileInfo' for extra details.
     *
     * @summary ⚫🔴🔵 Returns information about all weight measures used to display dish weights.
     * @throws FetchError<400, types.GetV2DatasetWeightmeasuresDishesResponse400> Invalid syntax
     */
    getV2DatasetWeightmeasuresDishes(metadata?: types.GetV2DatasetWeightmeasuresDishesMetadataParam): Promise<FetchResponse<200, types.GetV2DatasetWeightmeasuresDishesResponse200>>;
    /**
     * This endpoint returns an object populated with useful information for displaying
     * ingredient weight measures such as the
     * full length and abbreviated name of each measure, and its conversion rate to grams. The
     * conversion rate is
     * specially important as our API requires all weights to be provided to us in grams.
     *
     * All measures returned will be translated into the user-preferred language. Check
     * endpoint '/profile/modifyUserProfileInfo' for extra details.
     *
     * @summary ⚫🔴🔵 Returns information about all weight measures used to display ingredient weights.
     * @throws FetchError<400, types.GetV2DatasetWeightmeasuresIngredientsResponse400> Invalid syntax
     */
    getV2DatasetWeightmeasuresIngredients(metadata?: types.GetV2DatasetWeightmeasuresIngredientsMetadataParam): Promise<FetchResponse<200, types.GetV2DatasetWeightmeasuresIngredientsResponse200>>;
    /**
     * This endpoint provides information about the APIUserManagers your company has created.
     *
     * &nbsp;
     *
     * The response contains the IDs, email, username and token of each APIUserManager
     * returned.
     *
     * @summary ⚫ Retrieve all the APIUserManager your company has.
     */
    getV2Managers(): Promise<FetchResponse<200, types.GetV2ManagersResponse200>>;
    /**
     * This endpoint is used to create a new APIUserManager.
     *
     * &nbsp;
     *
     * To create a new APIUserManager a username, an email and a password must be provided.
     * Ensure that the passwords you use are securely provided to the physical person that will
     * use the account.
     *
     * @summary ⚫ Create a new APIUserManager for your company.
     * @throws FetchError<400, types.PostV2ManagersResponse400> Bad request
     */
    postV2Managers(body: types.PostV2ManagersBodyParam): Promise<FetchResponse<200, types.PostV2ManagersResponse200>>;
    /**
     * This endpoint is used to edit the profile information of an existent APIUserManager.
     *
     * &nbsp;
     *
     * You must provide its user ID through the endpoint path. Make sure you obtain the
     * APIUserManager ID properly by using the '/v2/managers' GET endpoint.
     *
     * @summary ⚫🔵 Update the profile information for an existent APIUserManager from your company.
     * @throws FetchError<404, types.PatchV2ManagersManagerIdResponse404> Not found
     */
    patchV2ManagersManager_id(body: types.PatchV2ManagersManagerIdBodyParam, metadata: types.PatchV2ManagersManagerIdMetadataParam): Promise<FetchResponse<number, unknown>>;
    patchV2ManagersManager_id(metadata: types.PatchV2ManagersManagerIdMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * This endpoint is used to delete an existent APIUserManager.
     *
     * &nbsp;
     *
     * To delete an APIUserManager you must provide its user ID through the endpoint path. Make
     * sure you obtain the APIUserManager ID properly by using the '/v2/managers' GET endpoint.
     *
     * @summary ⚫ Delete an existent APIUserManager from your company.
     * @throws FetchError<404, types.DeleteV2ManagersManagerIdResponse404> Not found
     * @throws FetchError<500, types.DeleteV2ManagersManagerIdResponse500> Internal Server Error
     */
    deleteV2ManagersManager_id(metadata: types.DeleteV2ManagersManagerIdMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * DEPRECATED NAME. Use POST /v2/managers instead.
     *
     * @summary ⚫ Create a new APIUserManager for your company.
     */
    postV2ManagersCreateapiusermanager(): Promise<FetchResponse<number, unknown>>;
    /**
     * This endpoint is used to create a new Access Entry for one of your APIUserManagers. An
     * access entry consists in a relationship between an APIUserManager and an APIUser.
     * Creating this entry will give the APIUserManager access to the provided APIUser
     * information, with the ability to modify some of the information/nutritional goals of the
     * APIUser.
     *
     * &nbsp;
     *
     * To create an access entry, both the user ID of the APIUserManager and the APIUser are
     * required. Ensure that you are giving access to the proper users, as sensitive
     * information of the APIUser might be shared with the APIUserManager.
     *
     * @summary ⚫ Create a new Access Entry for one of your APIUserManagers.
     * @throws FetchError<400, types.PostV2ManagersUseraccessResponse400> Bad request
     * @throws FetchError<404, types.PostV2ManagersUseraccessResponse404> Not found
     */
    postV2ManagersUseraccess(body: types.PostV2ManagersUseraccessBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * This endpoint is used to delete an Access Entry from one of your APIUserManagers. An
     * access entry consists in a relationship between an APIUserManager and an APIUser.
     * Deleting the existent entry will revoke the APIUserManager access to the provided
     * APIUser information, as well as the ability to modify some of the
     * information/nutritional goals of the APIUser.
     *
     * &nbsp;
     *
     * To delete an access entry, both the user ID of the APIUserManager and the APIUser are
     * required. Ensure that you are revoking access to the proper users.
     *
     * @summary ⚫ Delete an existent Access Entry from one of your APIUserManagers.
     * @throws FetchError<404, types.DeleteV2ManagersUseraccessResponse404> Not found
     */
    deleteV2ManagersUseraccess(body: types.DeleteV2ManagersUseraccessBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * This endpoint provides a list with all the IDs of the APIUsers an APIUserManager has
     * access to.
     *
     * @summary ⚫🔵 Retrieve all the APIUsers an APIUserManager has access to.
     * @throws FetchError<404, types.GetV2ManagersUseraccessResponse404> Not found
     */
    getV2ManagersUseraccess(metadata?: types.GetV2ManagersUseraccessMetadataParam): Promise<FetchResponse<200, types.GetV2ManagersUseraccessResponse200>>;
    /**
     * This endpoint returns the information from the specified APIUser which is accessible by
     * the APIUserManager/company.
     *
     * &nbsp;
     *
     * Read the specification of the response body to see the available fields with their
     * descriptions.
     *
     * &nbsp;
     *
     * This endpoint is the same as '/v2/profile/getUserProfileInfo'.
     *
     * @summary ⚫🔵 Get a user's profile information.
     * @throws FetchError<400, types.GetV2ManagersGetuserprofileinfoUseridResponse400> Bad request.
     * @throws FetchError<404, types.GetV2ManagersGetuserprofileinfoUseridResponse404> Not found.
     */
    getV2ManagersGetuserprofileinfoUserid(metadata: types.GetV2ManagersGetuserprofileinfoUseridMetadataParam): Promise<FetchResponse<200, types.GetV2ManagersGetuserprofileinfoUseridResponse200>>;
    /**
     * This endpoint allows you to modify the profile and main attributes of an end-user
     * (APIUser). This information associated to the user can be used for features like
     * improving and customizing the output of the food recognition capabilities, personalizing
     * the nutrition recommendations and nutrition plans, adapting to the user intake patterns,
     * etc.
     *
     * &nbsp;
     *
     * Read the specification of the request body to see the available fields with their
     * descriptions.
     *
     * &nbsp;
     *
     * This endpoint is the same as `/v2/profile/modifyUserProfileInfo` and
     * `/v2/users/modifyUserProfileInfo`.
     *
     * &nbsp;
     *
     * ### 🌍 Geographic and Language Personalization
     *
     * We highly recommend including the optional fields `country` and `language` in the
     * request body:
     *
     * - **`country`** (ISO 3166‑1 alpha‑2 code, e.g., `US`, `FR`, `JP`):
     *   Providing the country allows LogMeal to geographically refine its food recognition
     * capabilities.
     *   This enables improved detection accuracy for region-specific dishes and eating
     * patterns, leading to better personalization in nutrition analysis.
     *
     * - **`language`** (e.g., `en`, `es`, `fr`):
     *   Setting the preferred language ensures that the names of food items, ingredients,
     * nutrients, and other elements are returned in the specified language, offering a better
     * user experience tailored to each APIUser.
     *
     * Including these parameters increases the contextual accuracy and relevance of all
     * subsequent API responses.
     *
     * &nbsp;
     *
     * ### 🥗 Customizing Recommended Food Group Consumption
     *
     * You can also use this endpoint to **customize the recommended daily or weekly food group
     * portions** for a user by passing the `min_max_food_groups` field.
     * This allows setting personalized minimum and/or maximum portion limits per food group,
     * which will be taken into account during dietary analysis and goal calculations.
     *
     * &nbsp;
     *
     * Important constraints:
     *
     * - If you want to indicate that a food group has **no minimum requirement**, use `null`
     * as the `min` value. You must **not** use `0`, since `0` would imply the user is expected
     * to consume exactly 0 portions, which is incorrect for `min`.
     *
     * - If you want to explicitly restrict a user from consuming a food group, set the `max`
     * value to `0`. This means that any intake of that group will be considered a deviation
     * from the goal.
     *
     * @summary ⚫🔵 Modify a user's profile information.
     * @throws FetchError<400, types.PostV2ManagersModifyuserprofileinfoUseridResponse400> Bad request.
     * @throws FetchError<404, types.PostV2ManagersModifyuserprofileinfoUseridResponse404> Not found.
     */
    postV2ManagersModifyuserprofileinfoUserid(body: types.PostV2ManagersModifyuserprofileinfoUseridBodyParam, metadata: types.PostV2ManagersModifyuserprofileinfoUseridMetadataParam): Promise<FetchResponse<200, types.PostV2ManagersModifyuserprofileinfoUseridResponse200>>;
    /**
     * This endpoint is used to validate a pair of user and password values assigned to a user
     * of type APIUserManager. After the pair validation is performed the token of the user is
     * returned together with a set of useful profile information.
     *
     * &nbsp;
     *
     * Note that this endpoint does NOT require a token to be called.
     *
     * @summary 🔵 Login validation credentials for APIUserManagers.
     * @throws FetchError<400, types.PostV2ManagersLoginResponse400> Bad request
     */
    postV2ManagersLogin(body: types.PostV2ManagersLoginBodyParam): Promise<FetchResponse<200, types.PostV2ManagersLoginResponse200>>;
    /**
     * This endpoint returns the total Nutri-Score for an image corresponding to the provided
     * image id. The image id should be for one of the images that the APIUser has already
     * uploaded to the LogMeal API as part of any queries related to food recognition or
     * nutritional information analysis. The score calculation takes into consideration all
     * dishes appearing in the image and gets the average of the Nutri-Scores per 100g of each
     * dish.
     *
     * &nbsp;
     *
     * The range of values for the standardized Nutri-Score is between 0 and 100 with 100 being
     * the best score possible. This is a rescaled and standardized version of the original
     * Nutri-Score where the values are between -15 to 40. Like the original score scale, this
     * rescaled score range can be represented as 5 categories namely A,B,C,D,E.
     *
     *
     * Values    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;  Category
     *
     * &nbsp;&nbsp; 0 - 36      &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;   E
     *
     * &nbsp;&nbsp; 37 - 52     &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; D
     *
     * &nbsp;&nbsp; 53 - 67     &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;  C
     *
     * &nbsp;&nbsp; 68 - 72     &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; B
     *
     * &nbsp;&nbsp; 73 - 100    &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;   A
     *
     *
     * &nbsp;
     * The Nutri-Score values provided can be null in case a dish name was confirmed in the
     * endpoint /confirm/dish that does not belong to the logmeal source, thus we do not have
     * nutritional information for it.
     *
     * &nbsp;
     *
     * For more information about the Nutri-Score [visit this
     * link](https://nutriscore.colruytgroup.com/colruytgroup/en/about-nutri-score).
     *
     * &nbsp;
     * Read the specification of the response body to see the available fields with their
     * descriptions.
     *
     * @summary 🔴 Get Nutri-Score for an image.
     * @throws FetchError<400, types.GetV2ScoreImageidNutriscoreResponse400> Bad request.
     * @throws FetchError<404, types.GetV2ScoreImageidNutriscoreResponse404> Not found.
     */
    getV2ScoreImageidNutriscore(metadata: types.GetV2ScoreImageidNutriscoreMetadataParam): Promise<FetchResponse<200, types.GetV2ScoreImageidNutriscoreResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint returns the information about the Nutri-Score for a provided date and
     * occasion based on the APIUser's food intake on that day. This score is the average
     * Nutri-Score of all the images for the given day and occasion. For more information about
     * Nutri-Score of images, see endpoint '/v2/score/{imageId}/nutriScore'.
     *
     * &nbsp;
     *
     * For more information about the Nutri-Score [visit this
     * link](https://nutriscore.colruytgroup.com/colruytgroup/en/about-nutri-score)
     *
     * &nbsp;
     *
     * Read the specification of the response body to see the available fields with their
     * descriptions.
     *
     * @summary 🔴 Get total Nutri-Score for specific date and occasion. ⏱
     * @throws FetchError<400, types.GetV2ScoreDateMealOccasionNutriscoreResponse400> Bad request.
     * @throws FetchError<404, types.GetV2ScoreDateMealOccasionNutriscoreResponse404> Not found.
     */
    getV2ScoreDateMealOccasionNutriscore(metadata: types.GetV2ScoreDateMealOccasionNutriscoreMetadataParam): Promise<FetchResponse<200, types.GetV2ScoreDateMealOccasionNutriscoreResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint returns the information about the Nutri-Score for a provided date based on
     * the APIUser's food intake on that day. This score is the average Nutri-Score of all the
     * images for the given day. For more information about Nutri-Score of images, see endpoint
     * '/v2/score/{imageId}/nutriScore'.
     *
     * &nbsp;
     *
     * For more information about the Nutri-Score [visit this
     * link](https://nutriscore.colruytgroup.com/colruytgroup/en/about-nutri-score)
     *
     * &nbsp;
     *
     * Read the specification of the response body to see the available fields with their
     * descriptions.
     *
     * @summary 🔴 Get total Nutri-Score for a specific date. ⏱
     * @throws FetchError<400, types.GetV2ScoreDateMealNutriscoreResponse400> Bad request.
     * @throws FetchError<404, types.GetV2ScoreDateMealNutriscoreResponse404> Not found.
     */
    getV2ScoreDateMealNutriscore(metadata: types.GetV2ScoreDateMealNutriscoreMetadataParam): Promise<FetchResponse<200, types.GetV2ScoreDateMealNutriscoreResponse200>>;
    /**
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint returns the information about the 'Variety Score' for a duration of time
     * and occasion (if provided) based on the APIUser's food intake over that time.
     *
     * &nbsp;
     *
     * The 'Variety Score' is a method of intake analysis for a measurement of how varied a
     * user's diet is. This score considers two main aspects of the user diet. First one is the
     * variety element (e.g. how many different types of food groups the user diet has covered)
     * and the second one is the nutritional scoring of dishes belonging to these food groups.
     * The nutritional scoring is optional and only considered on user requests. The more
     * varied the diet for certain user is, the higher this score will be. If the nutritional
     * scoring is considered, it works as a weighing term for the variety of food groups
     * consumed. The range of the value for the variety score is between 0-100 with 100 being
     * the best score possible.
     *
     *
     * <!-- &nbsp;-->
     *
     * <!-- For instance, if a user consumed a dish from the food group 'dairy_products' and
     * the standardized Nutri-Score(between 0 and 100) (Given nutritional scoring needs to be
     * considered) of that dish is 60, then final weight of that food group in the variety
     * calculation will be 1*60 = 60.-->
     *
     * &nbsp;
     *
     * For more information about the Nutri-Score [visit this
     * link](https://nutriscore.colruytgroup.com/colruytgroup/en/about-nutri-score)
     *
     * &nbsp;
     *
     * Our customized 'Variety Score' is also inspired by the 'Dietary Variety Score' that was
     * proposed and clinically tested in this scientific study: Drewnowski A, Renderson SA,
     * Driscoll A, Rolls BJ. The Dietary Variety Score: assessing diet quality in healthy young
     * and older adults. Journal of the American Dietetic Association. 1997 Mar 1;97(3):266-71.
     *
     * &nbsp;
     *
     * Read the specification of the response body to see the available fields with their
     * descriptions.
     *
     * @summary 🔴 Get Variety Score for a provided time period and an occasion (optional). ⏱
     * @throws FetchError<400, types.GetV2ScoreVarietyResponse400> Bad request.
     * @throws FetchError<404, types.GetV2ScoreVarietyResponse404> Not found.
     */
    getV2ScoreVariety(metadata: types.GetV2ScoreVarietyMetadataParam): Promise<FetchResponse<200, types.GetV2ScoreVarietyResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint returns a list of dish ids as a recommendation after analysing the
     * APIUser's intakes over the last days. The returned dishes belong to the LogMeal
     * database, see endpoint '/v2/dataset/dishes'.
     *
     * &nbsp;
     *
     * The recommendation process first analyses the nutritional information of the APIUser's
     * intakes over the last days and calculates a measurement named 'Variety Score'. For more
     * information about this score, check endpoint '/v2/score/variety'. After this step, a
     * list of food groups is calculated that should optimize this score and finally optimal
     * dishes belonging to these food groups are recommended as the final output.
     *
     * &nbsp;
     *
     * Read the specification of the response body to see the available fields with their
     * descriptions.
     *
     * @summary 🔴 Get dish recommendation for an APIUser. ⏱⭐
     * @throws FetchError<400, types.GetV2RecommendDishResponse400> Bad request.
     * @throws FetchError<404, types.GetV2RecommendDishResponse404> Not found.
     */
    getV2RecommendDish(metadata: types.GetV2RecommendDishMetadataParam): Promise<FetchResponse<200, types.GetV2RecommendDishResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     * &nbsp;
     *
     * This endpoint returns a set of recommended recipes for an APIUser based on the intakes
     * reported. The recipes recommended contain all the detailed information for cooking the
     * dish with a similar format of a food recipe book.
     *
     * &nbsp;
     *
     * The recommendation process consists of three main steps:
     * 1. First, it tries to get the suitable dishes that the users should eat to improve the
     * 'Variety Score' of their diet. For more information about this score, check endpoint
     * '/v2/score/variety' (alternatively, a list of preferred dishes can be provided as a
     * parameter to this endpoint). If not provided, the 'v2/recommend/dish' endpoint is used
     * internally to get the recommended dishes.
     * 2. Once the dishes are obtained, a list of pre-stored recipes for these dishes are
     * gathered.
     * 3. In order to improve the personalisation of this recommendation process, a final
     * filtering method is carried out where APIUser's diet preferences and food restrictions
     * are taken into consideration. So for better results, it is advised to add these user
     * attributes to the API via the '/v2/profile/modifyUserProfileInfo' endpoint.
     *
     * &nbsp;
     *
     * Read the specification of the response body to see the available fields with their
     * descriptions.
     *
     * @summary 🔴 Get recipes recommendation for an APIUser. ⏱⭐
     * @throws FetchError<400, types.GetV2RecommendRecipeResponse400> Bad request.
     * @throws FetchError<404, types.GetV2RecommendRecipeResponse404> Not found.
     */
    getV2RecommendRecipe(metadata: types.GetV2RecommendRecipeMetadataParam): Promise<FetchResponse<200, types.GetV2RecommendRecipeResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     *
     * <span style='color:orange; font-size: 1.2em; font-weight: bold;'>(D)</span>
     * <strong>Limited amount of daily calls per user.</strong>
     *
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * It applies the same food segmentation procedure as in /image/segmentation/complete and
     * additionally it automatically calculates the food quantity for each of the detected
     * regions.
     *
     *
     * &nbsp;
     *
     * **Geographic Personalization**: we recommend setting the `country` parameter associated
     * to the end-user (APIUser) before applying any food recognition/segmentation call. See
     * any `/modifyUserProfileInfo` endpoint for additional details.
     *
     * &nbsp;
     *
     *
     * **IMPORTANT:** the food quantity procedure runs in background, this means that
     * immediately after this food recognition request
     * finishes, the food quantity will not be calculated yet. If you use any endpoint that
     * retrieves ingredients, nutritional information
     * or any other intake-related data, standard food quantities will be presented. After some
     * seconds, immediately when the quantity
     * estimation ends, all values for all endpoint calls will be automatically updated. You
     * can get a status of the quantity estimation
     * procedure by calling either GET /intake or GET /history/getIntakesList and checking the
     * attribute 'quantity_prediction_status'.
     *
     *
     * &nbsp;
     *
     *
     * Additionally, any endpoint and internal procedure that is based on food quantity uses by
     * default the automatically estimated food quantity (e.g. ingredients definition or
     * nutritional information estimation).
     * Note that the segmentation_results might not be directly applicable to the uploaded
     * image size. The segmentation pixel values are scaled depending on the
     * 'processed_image_size' values provided
     * for each of the images (the images might be sometimes resized depending on the needs of
     * the food recognition
     * algorithms used).
     *
     *
     * &nbsp;
     *
     *
     * In order to compute the food quantity a video sequence has to be provided. The video
     * must be extracted using the LogMeal SDK, that you will have to integrate into your App
     * accordingly. Two SDKs are available, the [iOS
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-ios) and the [Android
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-android).
     *
     *
     * &nbsp;
     *
     *
     * **IMPORTANT**: Note that this endpoint has two parameters in the request body ('image'
     * and 'sequence') which are in the 'multipart/form-data', and the remaining parameters are
     * in 'application/json'. You can check it from the dropdown from the right corner.
     *
     * @summary 🔴 Multiple Food Dishes Segmentation ⏱ Detects every food item on the image, recognises
     * it and then automatically estimates the food quantity present in it.
     * @throws FetchError<400, types.PostV2ImageSegmentationCompleteQuantityResponse400> Bad request. Invalid Image/File, problems saving sent image
     */
    postV2ImageSegmentationCompleteQuantity(body: types.PostV2ImageSegmentationCompleteQuantityBodyParam, metadata?: types.PostV2ImageSegmentationCompleteQuantityMetadataParam): Promise<FetchResponse<200, types.PostV2ImageSegmentationCompleteQuantityResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     *
     * <span style='color:orange; font-size: 1.2em; font-weight: bold;'>(D)</span>
     * <strong>Limited amount of daily calls per user.</strong>
     *
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * It applies the same food segmentation procedure as in /image/segmentation/complete and
     * additionally it automatically calculates the food quantity for each of the detected
     * regions.
     *
     *
     * &nbsp;
     *
     * **Geographic Personalization**: we recommend setting the `country` parameter associated
     * to the end-user (APIUser) before applying any food recognition/segmentation call. See
     * any `/modifyUserProfileInfo` endpoint for additional details.
     *
     * &nbsp;
     *
     *
     * **IMPORTANT:** the food quantity procedure runs in background, this means that
     * immediately after this food recognition request
     * finishes, the food quantity will not be calculated yet. If you use any endpoint that
     * retrieves ingredients, nutritional information
     * or any other intake-related data, standard food quantities will be presented. After some
     * seconds, immediately when the quantity
     * estimation ends, all values for all endpoint calls will be automatically updated. You
     * can get a status of the quantity estimation
     * procedure by calling either GET /intake or GET /history/getIntakesList and checking the
     * attribute 'quantity_prediction_status'.
     *
     *
     * &nbsp;
     *
     *
     * Additionally, any endpoint and internal procedure that is based on food quantity uses by
     * default the automatically estimated food quantity (e.g. ingredients definition or
     * nutritional information estimation).
     * Note that the segmentation_results might not be directly applicable to the uploaded
     * image size. The segmentation pixel values are scaled depending on the
     * 'processed_image_size' values provided
     * for each of the images (the images might be sometimes resized depending on the needs of
     * the food recognition
     * algorithms used).
     *
     *
     * &nbsp;
     *
     *
     * In order to compute the food quantity a video sequence has to be provided. The video
     * must be extracted using the LogMeal SDK, that you will have to integrate into your App
     * accordingly. Two SDKs are available, the [iOS
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-ios) and the [Android
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-android).
     *
     *
     * &nbsp;
     *
     *
     * **IMPORTANT**: Note that this endpoint has two parameters in the request body ('image'
     * and 'sequence') which are in the 'multipart/form-data', and the remaining parameters are
     * in 'application/json'. You can check it from the dropdown from the right corner.
     *
     * @summary 🔴 Multiple Food Dishes Segmentation ⏱ Detects every food item on the image, recognises
     * it and then automatically estimates the food quantity present in it.
     * @throws FetchError<400, types.PostV2ImageSegmentationCompleteQuantityModelVersionResponse400> Bad request. Invalid Image/File, problems saving sent image
     */
    postV2ImageSegmentationCompleteQuantityModel_version(body: types.PostV2ImageSegmentationCompleteQuantityModelVersionBodyParam, metadata: types.PostV2ImageSegmentationCompleteQuantityModelVersionMetadataParam): Promise<FetchResponse<200, types.PostV2ImageSegmentationCompleteQuantityModelVersionResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     *
     * <span style='color:orange; font-size: 1.2em; font-weight: bold;'>(D)</span>
     * <strong>Limited amount of daily calls per user.</strong>
     *
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * It applies the same food segmentation procedure as in /image/segmentation/complete and
     * additionally it automatically calculates the food quantity for each of the detected
     * regions.
     * The only output difference in this endpoint is that an additional attribute named
     * 'serving_size' is provided for each of the elements inside the 'segmentation_results'
     * list.
     *
     * &nbsp;
     *
     * **Geographic Personalization**: we recommend setting the `country` parameter associated
     * to the end-user (APIUser) before applying any food recognition/segmentation call. See
     * any `/modifyUserProfileInfo` endpoint for additional details.
     *
     * &nbsp;
     *
     *
     * Additionally, any endpoint and internal procedure that is based on food quantity uses by
     * default the automatically estimated food quantity (e.g. ingredients definition or
     * nutritional information estimation).
     * Note that the segmentation_results might not be directly applicable to the uploaded
     * image size. The segmentation pixel values are scaled depending on the
     * 'processed_image_size' values provided
     * for each of the images (the images might be sometimes resized depending on the needs of
     * the food recognition
     * algorithms used).
     *
     *
     * &nbsp;
     *
     *
     * In order to compute the food quantity a depth image has to be provided. The depth image
     * must be extracted using the LogMeal Depth SDK, that you will have to integrate into your
     * App accordingly. Two SDKs are available, the [iOS Depth
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-ios) and the [Android Depth
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-android).
     *
     *
     * &nbsp;
     *
     *
     * **IMPORTANT**: Note that this endpoint has two parameters in the request body ('image'
     * and 'depth') which are in the 'multipart/form-data', and the remaining parameters are in
     * 'application/json'. You can check it from the dropdown from the right corner.
     *
     * @summary 🔴 Multiple Food Dishes Segmentation ⏱⭐ Detects every food item on the image, recognises
     * it and then automatically detects the food quantity present in it.
     * @throws FetchError<400, types.PostV2ImageSegmentationCompleteQuantityDepthResponse400> Bad request. Invalid Image/File, problems saving sent image
     */
    postV2ImageSegmentationCompleteQuantity_depth(body: types.PostV2ImageSegmentationCompleteQuantityDepthBodyParam, metadata?: types.PostV2ImageSegmentationCompleteQuantityDepthMetadataParam): Promise<FetchResponse<200, types.PostV2ImageSegmentationCompleteQuantityDepthResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     *
     * <span style='color:orange; font-size: 1.2em; font-weight: bold;'>(D)</span>
     * <strong>Limited amount of daily calls per user.</strong>
     *
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * It applies the same food segmentation procedure as in /image/segmentation/complete and
     * additionally it automatically calculates the food quantity for each of the detected
     * regions.
     * The only output difference in this endpoint is that an additional attribute named
     * 'serving_size' is provided for each of the elements inside the 'segmentation_results'
     * list.
     *
     * &nbsp;
     *
     * **Geographic Personalization**: we recommend setting the `country` parameter associated
     * to the end-user (APIUser) before applying any food recognition/segmentation call. See
     * any `/modifyUserProfileInfo` endpoint for additional details.
     *
     * &nbsp;
     *
     *
     * Additionally, any endpoint and internal procedure that is based on food quantity uses by
     * default the automatically estimated food quantity (e.g. ingredients definition or
     * nutritional information estimation).
     * Note that the segmentation_results might not be directly applicable to the uploaded
     * image size. The segmentation pixel values are scaled depending on the
     * 'processed_image_size' values provided
     * for each of the images (the images might be sometimes resized depending on the needs of
     * the food recognition
     * algorithms used).
     *
     *
     * &nbsp;
     *
     *
     * In order to compute the food quantity a depth image has to be provided. The depth image
     * must be extracted using the LogMeal Depth SDK, that you will have to integrate into your
     * App accordingly. Two SDKs are available, the [iOS Depth
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-ios) and the [Android Depth
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-android).
     *
     *
     * &nbsp;
     *
     *
     * **IMPORTANT**: Note that this endpoint has two parameters in the request body ('image'
     * and 'depth') which are in the 'multipart/form-data', and the remaining parameters are in
     * 'application/json'. You can check it from the dropdown from the right corner.
     *
     * @summary 🔴 Multiple Food Dishes Segmentation ⏱⭐ Detects every food item on the image, recognises
     * it and then automatically detects the food quantity present in it.
     * @throws FetchError<400, types.PostV2ImageSegmentationCompleteQuantityDepthModelVersionResponse400> Bad request. Invalid Image/File, problems saving sent image
     */
    postV2ImageSegmentationCompleteQuantity_depthModel_version(body: types.PostV2ImageSegmentationCompleteQuantityDepthModelVersionBodyParam, metadata: types.PostV2ImageSegmentationCompleteQuantityDepthModelVersionMetadataParam): Promise<FetchResponse<200, types.PostV2ImageSegmentationCompleteQuantityDepthModelVersionResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     *
     * <span style='color:orange; font-size: 1.2em; font-weight: bold;'>(D)</span>
     * <strong>Limited amount of daily calls per user.</strong>
     *
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * This endpoint must be called attached to an already existent food segmentation
     * prediction (Pre-consumption image).
     * It applies the same food segmentation procedure as in /image/segmentation/complete but
     * on an image that contains leftovers.
     *
     *
     * &nbsp;
     *
     *
     * Optionally, the endpoint allows providing a video sequence in the same format as
     * /image/segmentation/complete/quantity to increase the leftovers estimation precision.
     * The video sequence must be extracted using the LogMeal SDK, that you will have to
     * integrate into your App accordingly. Two SDKs are available, the [iOS
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-ios) and the [Android
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-android).
     * If a video sequence is provided an additional attribute named 'serving_size' is provided
     * for each and every one of the elements inside the 'segmentation_results' list.
     * Note that the segmentation_results might not be directly applicable to the uploaded
     * image size. The segmentation pixel values are scaled depending on the
     * 'processed_image_size' values provided
     * for each of the images (the images might be sometimes resized depending on the needs of
     * the food recognition
     * algorithms used).
     *
     *
     * &nbsp;
     *
     *
     * **IMPORTANT:** the food quantity procedure runs in background, this means that
     * immediately after this food recognition request
     * finishes, the food quantity will not be calculated yet. If you use any endpoint that
     * retrieves ingredients, nutritional information
     * or any other intake-related data, standard food quantities will be presented. After some
     * seconds, immediately when the quantity
     * estimation ends, all values for all endpoint calls will be automatically updated. You
     * can get a status of the quantity estimation
     * procedure by calling either GET /intake or GET /history/getIntakesList and checking the
     * attribute 'quantity_prediction_status'.
     *
     *
     * &nbsp;
     *
     *
     * **IMPORTANT**: Note that this endpoint has two parameters in the request body ('image'
     * and 'sequence') which are in the 'multipart/form-data', and the remaining parameters are
     * in 'application/json'. You can check it from the dropdown from the right corner.
     *
     * @summary 🔴 Food Waste Intake Detection ⏱⭐ Detects the leftovers or remaining food on a
     * dish/intake.
     * @throws FetchError<400, types.PostV2WasteDetectionIntakeResponse400> Bad request. Invalid Image/File, problems saving sent image
     */
    postV2WasteDetectionIntake(body: types.PostV2WasteDetectionIntakeBodyParam, metadata?: types.PostV2WasteDetectionIntakeMetadataParam): Promise<FetchResponse<200, types.PostV2WasteDetectionIntakeResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     *
     * <span style='color:orange; font-size: 1.2em; font-weight: bold;'>(D)</span>
     * <strong>Limited amount of daily calls per user.</strong>
     *
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * This endpoint must be called attached to an already existent food segmentation
     * prediction (Pre-consumption image).
     * It applies the same food segmentation procedure as in /image/segmentation/complete but
     * on an image that contains leftovers.
     *
     *
     * &nbsp;
     *
     *
     * Optionally, the endpoint allows providing a video sequence in the same format as
     * /image/segmentation/complete/quantity to increase the leftovers estimation precision.
     * The video sequence must be extracted using the LogMeal SDK, that you will have to
     * integrate into your App accordingly. Two SDKs are available, the [iOS
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-ios) and the [Android
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-android).
     * If a video sequence is provided an additional attribute named 'serving_size' is provided
     * for each and every one of the elements inside the 'segmentation_results' list.
     * Note that the segmentation_results might not be directly applicable to the uploaded
     * image size. The segmentation pixel values are scaled depending on the
     * 'processed_image_size' values provided
     * for each of the images (the images might be sometimes resized depending on the needs of
     * the food recognition
     * algorithms used).
     *
     *
     * &nbsp;
     *
     *
     * **IMPORTANT:** the food quantity procedure runs in background, this means that
     * immediately after this food recognition request
     * finishes, the food quantity will not be calculated yet. If you use any endpoint that
     * retrieves ingredients, nutritional information
     * or any other intake-related data, standard food quantities will be presented. After some
     * seconds, immediately when the quantity
     * estimation ends, all values for all endpoint calls will be automatically updated. You
     * can get a status of the quantity estimation
     * procedure by calling either GET /intake or GET /history/getIntakesList and checking the
     * attribute 'quantity_prediction_status'.
     *
     *
     * &nbsp;
     *
     *
     * **IMPORTANT**: Note that this endpoint has two parameters in the request body ('image'
     * and 'sequence') which are in the 'multipart/form-data', and the remaining parameters are
     * in 'application/json'. You can check it from the dropdown from the right corner.
     *
     * @summary 🔴 Food Waste Intake Detection ⏱⭐ Detects the leftovers or remaining food on a
     * dish/intake.
     * @throws FetchError<400, types.PostV2WasteDetectionIntakeModelVersionResponse400> Bad request. Invalid Image/File, problems saving sent image
     */
    postV2WasteDetectionIntakeModel_version(body: types.PostV2WasteDetectionIntakeModelVersionBodyParam, metadata: types.PostV2WasteDetectionIntakeModelVersionMetadataParam): Promise<FetchResponse<200, types.PostV2WasteDetectionIntakeModelVersionResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     *
     * <span style='color:orange; font-size: 1.2em; font-weight: bold;'>(D)</span>
     * <strong>Limited amount of daily calls per user.</strong>
     *
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * This endpoint must be called attached to an already existent food segmentation
     * prediction (Pre-consumption image).
     * It applies the same food segmentation procedure as in /image/segmentation/complete but
     * on an image that contains leftovers.
     * For all the waste food item positions that were estimated to be matched to an item in
     * the preconsumption image, the parameter 'serving_size' will be returned with the
     * estimated food quantity.
     *
     *
     * &nbsp;
     *
     *
     * Optionally, the endpoint allows providing a depth image in the same format as
     * /image/segmentation/complete/quantity to increase the leftovers estimation precision.
     * The depth image must be extracted using the LogMeal Depth SDK, that you will have to
     * integrate into your App accordingly. Two SDKs are available, the [iOS Depth
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-ios) and the [Android Depth
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-android).
     * If a depth image is provided an additional attribute named 'serving_size' is provided
     * for each and every one of the elements inside the 'segmentation_results' list.
     * Note that the segmentation_results might not be directly applicable to the uploaded
     * image size. The segmentation pixel values are scaled depending on the
     * 'processed_image_size' values provided
     * for each of the images (the images might be sometimes resized depending on the needs of
     * the food recognition
     * algorithms used).
     *
     *
     * &nbsp;
     *
     *
     * **IMPORTANT**: Note that this endpoint has two parameters in the request body ('image'
     * and 'depth') which are in the 'multipart/form-data', and the remaining parameters are in
     * 'application/json'. You can check it from the dropdown from the right corner.
     *
     * @summary 🔴 Food Waste Intake Detection ⏱⭐ Detects the leftovers or remaining food on a
     * dish/intake.
     * @throws FetchError<400, types.PostV2WasteDetectionIntakeDepthResponse400> Bad request. Invalid Image/File, problems saving sent image
     */
    postV2WasteDetectionIntake_depth(body: types.PostV2WasteDetectionIntakeDepthBodyParam, metadata?: types.PostV2WasteDetectionIntakeDepthMetadataParam): Promise<FetchResponse<200, types.PostV2WasteDetectionIntakeDepthResponse200>>;
    /**
     * <span style='color:red; font-size: 1.8em; font-weight: bold;'>©</span> <strong>Consumes
     * your monthly credits. Limited amount of monthly calls, exceeding calls will be charged
     * as extras.</strong>
     *
     *
     * <span style='color:orange; font-size: 1.2em; font-weight: bold;'>(D)</span>
     * <strong>Limited amount of daily calls per user.</strong>
     *
     *
     * <span style='color:purple; font-size: 1.2em; font-weight: bold;'>(S)</span>
     * <strong>Limited amount of calls per second.</strong>
     *
     *
     * &nbsp;
     *
     *
     * This endpoint must be called attached to an already existent food segmentation
     * prediction (Pre-consumption image).
     * It applies the same food segmentation procedure as in /image/segmentation/complete but
     * on an image that contains leftovers.
     * For all the waste food item positions that were estimated to be matched to an item in
     * the preconsumption image, the parameter 'serving_size' will be returned with the
     * estimated food quantity.
     *
     *
     * &nbsp;
     *
     *
     * Optionally, the endpoint allows providing a depth image in the same format as
     * /image/segmentation/complete/quantity to increase the leftovers estimation precision.
     * The depth image must be extracted using the LogMeal Depth SDK, that you will have to
     * integrate into your App accordingly. Two SDKs are available, the [iOS Depth
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-ios) and the [Android Depth
     * SDK](https://gitlab.com/logmeal/logmeal-depth-sdk-android).
     * If a depth image is provided an additional attribute named 'serving_size' is provided
     * for each and every one of the elements inside the 'segmentation_results' list.
     * Note that the segmentation_results might not be directly applicable to the uploaded
     * image size. The segmentation pixel values are scaled depending on the
     * 'processed_image_size' values provided
     * for each of the images (the images might be sometimes resized depending on the needs of
     * the food recognition
     * algorithms used).
     *
     *
     * &nbsp;
     *
     *
     * **IMPORTANT**: Note that this endpoint has two parameters in the request body ('image'
     * and 'depth') which are in the 'multipart/form-data', and the remaining parameters are in
     * 'application/json'. You can check it from the dropdown from the right corner.
     *
     * @summary 🔴 Food Waste Intake Detection ⏱⭐ Detects the leftovers or remaining food on a
     * dish/intake.
     * @throws FetchError<400, types.PostV2WasteDetectionIntakeDepthModelVersionResponse400> Bad request. Invalid Image/File, problems saving sent image
     */
    postV2WasteDetectionIntake_depthModel_version(body: types.PostV2WasteDetectionIntakeDepthModelVersionBodyParam, metadata: types.PostV2WasteDetectionIntakeDepthModelVersionMetadataParam): Promise<FetchResponse<200, types.PostV2WasteDetectionIntakeDepthModelVersionResponse200>>;
    /**
     * With this endpoint, the user has the option to confirm which of the recognized leftover
     * dishes are correct and
     * which are the quantities left.
     *
     *
     * &nbsp;
     *
     *
     * By default, the source must be set to 'logmeal' and an ID corresponding to an existent
     * dish is expected.
     * You also have to provide a food item identifier for each of the confirmed dishes. This
     * implies adding the extra parameter 'food_item_position'.
     * This parameter consists of a list of elements, one per each confirmed dish, and it must
     * include an integer identifying the segmented region it corresponds to (see
     * 'food_item_position' in returned json for /waste/detection endpoints).
     *
     * @summary 🔴 Confirm dishes and quantities after applying food waste intake detection.
     * @throws FetchError<400, types.PostV2WasteConfirmResponse400> Bad request.
     */
    postV2WasteConfirm(body: types.PostV2WasteConfirmBodyParam, metadata?: types.PostV2WasteConfirmMetadataParam): Promise<FetchResponse<200, types.PostV2WasteConfirmResponse200>>;
    /**
     * With this endpoint, the user has the option to confirm which of the recognized leftover
     * dishes are correct and
     * which are the quantities left.
     *
     *
     * &nbsp;
     *
     *
     * By default, the source must be set to 'logmeal' and an ID corresponding to an existent
     * dish is expected.
     * You also have to provide a food item identifier for each of the confirmed dishes. This
     * implies adding the extra parameter 'food_item_position'.
     * This parameter consists of a list of elements, one per each confirmed dish, and it must
     * include an integer identifying the segmented region it corresponds to (see
     * 'food_item_position' in returned json for /waste/detection endpoints).
     *
     * @summary 🔴 Confirm dishes and quantities after applying food waste intake detection.
     * @throws FetchError<400, types.PostV2WasteConfirmModelVersionResponse400> Bad request.
     */
    postV2WasteConfirmModel_version(body: types.PostV2WasteConfirmModelVersionBodyParam, metadata: types.PostV2WasteConfirmModelVersionMetadataParam): Promise<FetchResponse<200, types.PostV2WasteConfirmModelVersionResponse200>>;
    /**
     * This endpoint returns the information and explanation about the Dysphagia measurement
     * options.
     *
     *
     * &nbsp;
     *
     *
     * The options are 'Adhesiveness' and 'Swallowing' followed by its numerical value (on a
     * scale from 1 to 5) specifying the difficulty on the intake, where 1 would be the easiest
     * level on the scale
     * and 5 the hardest one.
     *
     * @summary 🔴 Get different Dysphagia measurement options.
     */
    getV2DysphagiaOptions(): Promise<FetchResponse<200, types.GetV2DysphagiaOptionsResponse200>>;
    /**
     * This endpoint stores information about Dysphagia measurement option values for the given
     * imageId.
     * The measurement types, 'adhesiveness' and 'swallowing', can be passed individually or
     * together via the request's body, but at least one must be included.
     *
     * If the body is passed with an empty JSON, the previously stored measures will be
     * deleted. A measure type can be provided empty or null to delete that specific type.
     *
     * @summary 🔴 Stores Dysphagia measurement values for the given imageId.
     */
    postV2DysphagiaImageid(body: types.PostV2DysphagiaImageidBodyParam, metadata: types.PostV2DysphagiaImageidMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Upload a `.tsv` file to bulk import multiple Kiosk customers into your company account.
     *
     * The file must conform to the format defined in this spreadsheet:
     * [Customer Import
     * Format](https://docs.google.com/spreadsheets/d/1AmsD3NNwfGwiwBL63akzTVrtlsxFZOMq4mnDb9EnsjY/edit?gid=2104741353#gid=2104741353)
     *
     * @summary ⚫ Import multiple customers using a TSV file
     */
    postV2KioskExternalCustomersImport(body: types.PostV2KioskExternalCustomersImportBodyParam): Promise<FetchResponse<201, types.PostV2KioskExternalCustomersImportResponse201>>;
    /**
     * Create one or more new Kiosk customers associated with a given restaurant.
     * Anonymous identifiers can be included using `"None"` as the external user key.
     *
     * @summary ⚫ Add Kiosk customers for a restaurant
     */
    postV2KioskExternalCustomers(body: types.PostV2KioskExternalCustomersBodyParam): Promise<FetchResponse<201, types.PostV2KioskExternalCustomersResponse201>>;
    /**
     * Retrieves a list of all current Kiosk customer identifiers grouped by restaurant for
     * your company.
     *
     * @summary ⚫ Get all customer identifiers for your company
     */
    getV2KioskExternalCustomers(): Promise<FetchResponse<200, types.GetV2KioskExternalCustomersResponse200>>;
    /**
     * Deactivates all Kiosk customers assigned to a specified restaurant.
     * You must specify the `id_restaurant` in the request body.
     *
     * @summary ⚫ Deactivate all customers for a restaurant
     */
    deleteV2KioskExternalCustomers(body: types.DeleteV2KioskExternalCustomersBodyParam): Promise<FetchResponse<200, types.DeleteV2KioskExternalCustomersResponse200>>;
    /**
     * Deactivates Kiosk identifiers associated with a specific `external_user_id` for the
     * given restaurant.
     *
     * @summary ⚫ Deactivate a specific customer
     */
    deleteV2KioskExternalCustomersExternal_user_id(body: types.DeleteV2KioskExternalCustomersExternalUserIdBodyParam, metadata: types.DeleteV2KioskExternalCustomersExternalUserIdMetadataParam): Promise<FetchResponse<200, types.DeleteV2KioskExternalCustomersExternalUserIdResponse200>>;
    /**
     * Returns a list of restaurants linked to your Kiosk company, including their IDs and
     * display names.
     *
     * @summary ⚫ List Kiosk restaurants
     */
    getV2KioskExternalRestaurants(): Promise<FetchResponse<200, types.GetV2KioskExternalRestaurantsResponse200>>;
    /**
     * Retrieves a list of dishes that were served in a restaurant during a specific shift and
     * date,
     * based on the provided image ID.
     *
     * This endpoint allows users to obtain the dish information associated with a meal image.
     *
     * Each dish entry includes its internal identifier, name, and serving size.
     *
     * The response will return only dishes that were detected or registered in the
     * restaurant's daily menu
     * corresponding to the given image.
     *
     * @summary ⚫ Get dishes served based on an image ID
     */
    getV2KioskExternalDishes(metadata: types.GetV2KioskExternalDishesMetadataParam): Promise<FetchResponse<200, types.GetV2KioskExternalDishesResponse200>>;
}
declare const createSDK: SDK;
export default createSDK;
