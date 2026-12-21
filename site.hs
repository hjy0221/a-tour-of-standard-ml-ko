{-# LANGUAGE OverloadedStrings #-}
import Hakyll
import Control.Monad (forM)
import Data.List (sortOn)
import System.FilePath (takeBaseName)
import Text.Read (readMaybe)

key :: Identifier -> Compiler (Int, Int)
key i = do
  a <- getMetadataField' i "index"
  b <- getMetadataField' i "section"
  case (readMaybe a, readMaybe b) of
    (Just x, Just y) -> pure (x, y)
    _ -> fail ("Invalid chapter metadata: " ++ show i)

escapeExampleHtml :: String -> String
escapeExampleHtml = concatMap $ \c -> case c of
  '&' -> "&amp;"
  '<' -> "&lt;"
  '>' -> "&gt;"
  '"' -> "&quot;"
  '\'' -> "&#39;"
  _ -> [c]

main :: IO ()
main = hakyll $ do
  match "etc/*" $ route idRoute >> compile copyFileCompiler
  match "css/*.scss" $ route (setExtension "css") >> compile compressCssCompiler
  match "examples/*" $ route idRoute >> compile getResourceBody
  match "templates/*" $ compile templateBodyCompiler

  match "tour/*" $ version "metadata" $ compile getResourceBody

  match "tour/*" $ do
    route (setExtension "html")
    compile $ do
      ident <- getUnderlying
      current <- key ident
      metaPages <- loadAll ("tour/*" .&&. hasVersion "metadata") :: Compiler [Item String]
      indexed <- forM metaPages $ \p -> do
        k <- key (itemIdentifier p)
        pure (k, p)
      let pages = map snd (sortOn fst indexed)
          pos = takeWhile ((< current) . fst) (sortOn fst indexed)
          next = dropWhile ((<= current) . fst) (sortOn fst indexed)
          routeFor p = "/tour/" ++ takeBaseName (toFilePath (itemIdentifier p)) ++ ".html"
          pageContext = field "url" (pure . routeFor) <> defaultContext
          navigation = maybe mempty (constField "previousPageUrl" . routeFor . snd) (lastMaybe pos)
                    <> maybe mempty (constField "nextPageUrl" . routeFor . snd) (headMaybe next)
          exampleName = drop 6 (takeBaseName (toFilePath ident)) ++ ".sml"
          examplePath = "examples/" ++ exampleName
          exampleId = fromFilePath examplePath
      exampleIds <- getMatches "examples/*"
      exercise <- if exampleId `elem` exampleIds
        then do
          code <- loadBody exampleId
          pure (constField "code" (escapeExampleHtml code) <> constField "examplef" examplePath)
        else pure mempty
      let ctx = exercise <> navigation <> listField "pages" pageContext (pure pages) <> defaultContext
      pandocCompiler >>= loadAndApplyTemplate "templates/tour.html" ctx
                     >>= loadAndApplyTemplate "templates/default.html" ctx
                     >>= relativizeUrls
  create ["index.html"] $ do
    route idRoute
    compile $ makeItem ("<!doctype html><html lang=\"ko\"><meta charset=\"utf-8\"><meta http-equiv=\"refresh\" content=\"0; url=tour/welcome.html\"><title>Standard ML 입문</title><a href=\"tour/welcome.html\">교재 읽기</a></html>" :: String)
  create ["sitemap.xml"] $ do
    route idRoute
    compile $ do
      pages <- loadAll ("tour/*" .&&. hasNoVersion) :: Compiler [Item String]
      makeItem ("" :: String) >>= loadAndApplyTemplate "templates/sitemap.xml" (listField "entries" defaultContext (pure pages))

headMaybe :: [a] -> Maybe a
headMaybe [] = Nothing
headMaybe (x:_) = Just x

lastMaybe :: [a] -> Maybe a
lastMaybe [] = Nothing
lastMaybe xs = Just (last xs)
