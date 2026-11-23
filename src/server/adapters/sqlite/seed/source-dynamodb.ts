import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { requireEnv } from "@/server/env";
import type { SeedProject } from "./seed-types";

const TABLE = "portfolio";
const PARTITION = "projetos";

// reads every item of the partition, results already come ordered by the sort key
async function queryAll(): Promise<Record<string, unknown>[]> {
  // created here and not at the top, so .env.local is already loaded
  // the sdk reads the credentials (AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY) from the environment
  const client = DynamoDBDocumentClient.from(
    new DynamoDBClient({ region: requireEnv("AWS_REGION") }),
  );

  const items: Record<string, unknown>[] = [];
  let startKey: Record<string, unknown> | undefined;

  do {
    const page = await client.send(
      new QueryCommand({
        TableName: TABLE,
        KeyConditionExpression: "pk = :pk",
        // planned projects never leave dynamodb
        // status is a reserved word, so it needs the #status alias
        FilterExpression: "#status <> :planned",
        ExpressionAttributeNames: { "#status": "status" },
        ExpressionAttributeValues: { ":pk": PARTITION, ":planned": "planned" },
        ExclusiveStartKey: startKey,
      }),
    );
    items.push(...(page.Items ?? []));
    startKey = page.LastEvaluatedKey;
  } while (startKey);

  return items;
}

async function loadProjects(): Promise<SeedProject[]> {
  const items = await queryAll();

  return items.map(item => {
    const { sk, ...rest } = item;

    // sk in the NNN-slug format, the number becomes the order and the rest the slug
    const match = /^(\d{3})-(.+)$/.exec(String(sk));
    if (!match) throw new Error(`invalid sort key: ${String(sk)}`);

    const [, order, slug] = match;
    return {
      ...(rest as Omit<SeedProject, "slug" | "sortOrder">),
      slug,
      sortOrder: Number(order),
    };
  });
}

export { loadProjects };
