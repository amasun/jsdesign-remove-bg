if (jsDesign.command == "removebgfunc") {
  async function checkFill(fill, apiKey) {
    if (fill.type === "IMAGE") {
      jsDesign.showUI(__html__, { visible: false });

      const image = jsDesign.getImageByHash(fill.imageHash);
      const bytes = await image.getBytesAsync();

      jsDesign.ui.postMessage({
        type: "run",
        buffer: bytes.buffer,
        apikey: apiKey,
      });

      const response: { uint8Array: Uint8Array; credits: string } =
        await new Promise((resolve, reject) => {
          jsDesign.ui.onmessage = (res) => {
            if (
              typeof res["errors"] !== "undefined" &&
              Array.isArray(res["errors"]) &&
              res["errors"].length > 0
            ) {
              jsDesign.closePlugin(res["errors"][0].title);
            } else {
              resolve(res);
            }
          };
        });

      const newImageFill = JSON.parse(JSON.stringify(fill));
      newImageFill.imageHash = jsDesign.createImage(response.uint8Array).hash;

      return {
        fill: newImageFill,
        credits: response.credits,
        updated: true,
      };
    }
    return {
      fill: fill,
      updated: false,
    };
  }

  async function removeBG(node, apiKey) {
    let types = ["RECTANGLE", "ELLIPSE", "POLYGON", "STAR", "VECTOR", "TEXT"];
    if (types.indexOf(node.type) > -1) {
      let newFills = [],
        updated = false,
        check;
      for (const fill of node.fills) {
        check = await checkFill(fill, apiKey);
        updated = check.updated || updated;
        newFills.push(check.fill);
      }
      node.fills = newFills;
      jsDesign.closePlugin(
        updated
          ? `Image background removed${
              typeof check.credits !== "undefined" &&
              check.credits.toString().length > 0
                ? ` (${check.credits} ${
                    Number(check.credits) === 1 ? "credit" : "credits"
                  } charged)`
                : ""
            }.`
          : "Nothing changed (No credits charged)."
      );
    } else {
      jsDesign.closePlugin("Select a node with image fill.");
    }
  }

  if (jsDesign.currentPage.selection.length !== 1) {
    jsDesign.closePlugin("Select a single node.");
  }

  jsDesign.clientStorage.getAsync("removeBgApiKey").then((apiKey) => {
    if (apiKey) {
      removeBG(jsDesign.currentPage.selection[0], apiKey);
    } else {
      jsDesign.closePlugin("Set API Key first.");
    }
  });
} else if (jsDesign.command == "removebgkey") {
  jsDesign.clientStorage.getAsync("removeBgApiKey").then((apiKey) => {
    jsDesign.showUI(__html__, {
      height: 220,
      width: 348,
      visible: true,
      themeColors: true,
    });
    jsDesign.ui.postMessage({
      type: "key",
      apikey: apiKey,
    });
    jsDesign.ui.onmessage = (response) => {
      jsDesign.clientStorage.setAsync("removeBgApiKey", response).then(() => {
        jsDesign.closePlugin("API Key set.");
      });
    };
  });
}
