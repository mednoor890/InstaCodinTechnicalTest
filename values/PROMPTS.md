## Prompt  
I asked for the logic and a way to change the ids of products when creating a product.

## AI Output Review  
- AI used `DataSource.createQueryRunner()` .  
- calculating next index with `MAX(product.index) + 1`.  
- I added support for index override (shift others when needed).  
- SKU recompute still works with this approach.  

## Why  
I wanted product indices to stay consistent and to be able to insert at a desired position 


## Prompt  
"Update a product while keeping its data safe. Make sure variants and SKUCodes stay correct following this pattern "

## AI Output Review  
- AI used standard repository `update` + fetch pattern.  
-it returns the product with the relation  
- Variants’ SKUCodes remain consistent after updates.  

## Why  
I needed an  update that keeps the product and variant data follow the pattern in text of technicaltest pfd

## Prompt  
"Delete a product and reindex remaining products also i need you to  recompute SKUCodes for remaining  variants"

## AI Output Review  
- AI used `DataSource.createQueryRunner()` for transactional delete.  
- Products after the deleted one get reindexed.  
- All variant SKUCodes recompute automatically.  

## Why  
Ensures product order and SKUCodes stay correct after deletion.


## Prompt  
"Let s create an auth mechanism that have a seed user and uses jwt strategy and a guard to give the ability to only logged in user to access endpoints with the authorization header tht habe jwt token  Bearer"

## AI Output Review  
- AI followed the best practices from guards to using secret and jwt logic 
- AI gave the seed logic for the test user 
## Why  
I tested and the endpoint worked correctly and i added the guard to be global
