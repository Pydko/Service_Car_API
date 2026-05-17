import { describe } from "zod/v4/core";
import {hashPassword,comparePassword} from `../util/hasher.mjs`;

describe("Password tester", () =>{
    
    it("Hash the password", async() =>{
        const plainedPass = "myrefreshsecret";

        const hashedPass = await hashPassword(plainedPass);

        const isMatch = await comparePassword(plainedPass,hashedPass);

        expect(isMatch).toBe(true)
    });

    it("Compare the password", async() =>{
        const plainedPass = "myrefreshsecret";
        const wrongPass = "myrefreshsecret123";

        const hashedPass = await hashPassword(plainedPass);

        const isMatch = await comparePassword(wrongPass,hashedPass);


        expect(isMatch).toBe(false);
    });
})