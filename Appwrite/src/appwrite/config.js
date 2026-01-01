import conf from "../conf/conf";
import {Client,ID,Databases,Storage,Query} from "appwrite"


export class Service{
    client=new Client();
    databases;
    storage;
    constructor(){
        this.client
            .setEndpoint(conf.appwriteurl)
            .setProject(conf.appwriteProjectId)
        this.databases=new Databases(this.client)
        this.storage=new Storage(this.client);
    }
    async createPost({userId,status,featureImage,title,slug,content}){
        try{
            return await this.databases.createDocument(
             conf.appwriteDatabaseId,
             conf.appwriteCollectionId,
             slug,
             {
                userId,
                featureImage,
                status,
                title,
                content
             }   
            )
        }
        catch(err){
            throw err;
        }
    }
    async updatePost(slug,{userId,status,featureImage,title,content})
    {
        try{
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    userId,
                    title,
                    content,
                    featureImage,
                    status
                }
            )
        }
        catch(Err)
        {
            throw Err;
        }
       
    }

    async deletePost(slug)
    {
        try{
            return await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
           
        }
        catch(err){
            throw err;
        }
       
    }

    async getPost(slug){
        try{
            return await this.databases.getDocument(
                   conf.appwriteDatabaseId,
                   conf.appwriteCollectionId,
                   slug
            );
        }
        catch(err){
            console.log("There is an error",err);
            return false;
        }
    }

    async getPosts(queries=[Query.equal("status","active")]){
        try{
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                queries,
                100,
                0
            )
        }
        catch(err)
        {
            throw err;
        }
    }

    async uploadFile(file){
        try{
            return await this.storage.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            )
        }
        catch(err)
        {

            throw err;

        }
    }

    async deleteFile(fileId){
        try{
            return await this.storage.deleteFile(
                conf.appwriteBucketId,
                fileId
            )
        }
        catch(err)
        {
            console.log("There is an error",err);
            return false;
        }
    }

}

const service=new Service();

export default service;