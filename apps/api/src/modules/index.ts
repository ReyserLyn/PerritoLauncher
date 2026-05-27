import { Elysia } from "elysia";
import { homeRoute } from "./home";

const RootModules = new Elysia({ name: "routes" }).use(homeRoute);

export const modules = new Elysia().use(RootModules);
